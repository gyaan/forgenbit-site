const { contact, business, sorted, unclear, skipped } = $('Sort the payments').first().json;
const ai = $input.first().json.output;
const pounds = n => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n);
const standard = 'What was this for, and do you have a receipt?';

// Every unclear payment must end up in exactly one question
const waiting = new Map(unclear.map(p => [p.id, p]));
const questions = [];
for (const q of ai?.questions ?? []) {
  const payments = (q.ids ?? []).map(id => waiting.get(id)).filter(Boolean);
  if (!payments.length) continue;
  payments.forEach(p => waiting.delete(p.id));
  const text = String(q.question ?? '').replace(/\s+/g, ' ').trim();
  // No long numbers or links from AI: the dates and amounts come from the bank file
  const ok = text.endsWith('?') && text.length <= 220 && !/\d{3,}|https?:/.test(text);
  questions.push({ payments, text: ok ? text : standard });
}
const missed = waiting.size;
for (const p of waiting.values()) questions.push({ payments: [p], text: standard });
questions.sort((a, b) => unclear.indexOf(a.payments[0]) - unclear.indexOf(b.payments[0]));   // same order as the statement

const message = questions.length ? `Hi ${contact},

We are getting the records for ${business} ready and need your help with ${questions.length === 1 ? 'one thing' : questions.length + ' things'}. Short answers are fine. Please put the number beside each one.

${questions.map((q, i) => `${i + 1}. ${q.payments.map(p => `${p.date}, ${pounds(p.amount)} ${p.way} (${p.what})`).join('\n')}\n${q.text}`).join('\n\n')}

Thank you` : '';

const safe = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const box = s => `<pre style="white-space:pre-wrap;font:inherit;border:1px solid #bbb;border-radius:8px;padding:16px">${safe(s)}</pre>`;
const notes = [
  `${sorted.length} payments were explained by your own list.`,
  ai || !unclear.length ? '' : 'AI did not answer, so every payment has the standard question.',
  ai && missed ? `AI left out ${missed}, so ${missed === 1 ? 'it has' : 'they have'} the standard question.` : '',
  skipped.length ? `Could not read: ${skipped.join(', ')}. Check by hand.` : '',
].filter(Boolean);
return [{ json: { message, page: `<div style="font:16px/1.5 sans-serif;max-width:680px;margin:32px auto;padding:0 16px">
<h1 style="font-size:24px">${message ? 'Read this, then send it' : 'Nothing to ask'}</h1>
<p>${notes.map(safe).join('<br>')}</p>${message ? box(message) : ''}
<h2 style="font-size:18px">Explained by your list</h2>${box(sorted.map(p => `${p.date}  ${pounds(p.amount)} ${p.way}  ${p.what}: ${p.category}`).join('\n') || 'None')}</div>` } }];
