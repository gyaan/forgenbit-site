// AI has read the CVs. These fixed rules check its answers.
const files = $('One item per CV').all();
const texts = $('Get the text').all();
const plain = s => String(s ?? '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

// Turns "2024-07" into a month number, so dates can be added up
const now = new Date();
const today = now.getFullYear() * 12 + now.getMonth();
const month = s => {
  if (/^present$/i.test(s)) return today;
  const m = /^(\d{4})-(\d{2})$/.exec(s);
  return m ? m[1] * 12 + Number(m[2]) - 1 : null;
};

return $input.all().flatMap((item, i) => {
  const { cv, needs } = files[i].json;
  const text = texts[i].json.text ?? '';
  const ai = item.json.output;
  const row = (need, answer, proof) => ({ json: { cv, need, answer, proof } });

  if (plain(text).length < 80) return [row('Whole CV', 'Read by hand', 'No text in this file. It is probably a scan.')];
  if (!ai) return [row('Whole CV', 'Read by hand', 'AI did not answer for this CV.')];

  // A "yes" counts only when the quoted words are really in the CV
  const rows = needs.map((need, n) => {
    const a = ai.requirements.find(r => r.number === n + 1);
    const quote = plain(a?.quote).length > 2 && plain(text).includes(plain(a.quote)) ? a.quote : '';
    if (a?.answer === 'yes' && quote) return row(need, 'Found', quote);
    if (a?.answer === 'no') return row(need, 'Not found', quote);
    return row(need, 'Check', quote || 'No clear proof. Look in the CV or ask.');
  });

  // Add up the job dates. Months in two jobs at once count once.
  const worked = new Set();
  let undated = 0;
  for (const job of ai.jobs) {
    const start = month(job.start), end = month(job.end);
    if (start === null || end === null) undated++;
    else for (let m = start; m <= Math.min(end, today); m++) worked.add(m);
  }
  const years = (worked.size / 12).toFixed(1);
  const differs = ai.claimedYears && Math.abs(ai.claimedYears - worked.size / 12) >= 1;
  rows.push(row('Experience', undated || differs ? 'Check' : 'Added up',
    `Job dates add up to ${years} years.` +
    (ai.claimedYears ? ` The CV says ${ai.claimedYears}.` : '') +
    (undated ? ` Jobs without clear dates: ${undated}.` : '')));

  if (ai.textForAi || /ignore (all |any |the |your )*(previous|earlier|above|other)|(instructions?|note) (to|for) (the )?(ai|software|system)|you are an? (ai|assistant|language model)/i.test(text))
    rows.unshift(row('Warning', 'Check', 'This CV contains text written to influence the software.'));
  return rows;
});
