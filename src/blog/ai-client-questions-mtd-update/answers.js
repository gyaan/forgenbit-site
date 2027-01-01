const { questions, reply } = $('Find the questions').first().json;
const ai = $input.first().json.output;
const plain = s => String(s ?? '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const rows = questions.map(q => {
  const found = (ai?.answers ?? []).filter(a => Number(a.question) === q.number);
  const a = found[0];
  if (!a) return { ...q, state: 'Still open', note: ai ? 'No answer found' : 'AI did not answer. Read the reply yourself' };
  // An answer counts only when the client really wrote those words
  if (found.length > 1 || !plain(a.quote) || !plain(reply).includes(plain(a.quote)))
    return { ...q, state: 'Check', note: 'AI could not show clear words for this. Read the reply yourself' };
  // The same words can't settle two questions
  if (ai.answers.filter(b => plain(b.quote) === plain(a.quote)).length > 1)
    return { ...q, state: 'Check', note: `AI used the same words for two questions: “${a.quote}” Read the reply yourself` };
  return { ...q, state: a.stillNeeded ? 'Check' : 'Answered', note: `${a.meaning} “${a.quote}”${a.stillNeeded ? ' Still needed: ' + a.stillNeeded : ''}` };
});

const open = rows.filter(r => r.state === 'Still open');
const next = ai && open.length ? `Thank you, that helps. ${open.length === 1 ? 'One question is' : open.length + ' questions are'} still open:\n\n${open.map(r => `${r.number}. ${r.text}`).join('\n\n')}\n\nThank you` : '';

const safe = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>');
const cell = s => `<td style="border-top:1px solid #bbb;padding:10px 8px;vertical-align:top">${s}</td>`;
return [{ json: { rows, next, page: `<div style="font:16px/1.5 sans-serif;max-width:760px;margin:32px auto;padding:0 16px">
<h1 style="font-size:24px">${rows.length - open.length} of ${rows.length} questions have an answer to look at</h1>
<table style="border-collapse:collapse;width:100%">${rows.map(r => `<tr>${cell(safe(r.text))}${cell(`<b>${r.state}</b><br>${safe(r.note)}`)}</tr>`).join('')}</table>
${next ? `<h2 style="font-size:18px">To send next</h2><p style="border:1px solid #bbb;border-radius:8px;padding:16px">${safe(next)}</p>` : ''}</div>` } }];
