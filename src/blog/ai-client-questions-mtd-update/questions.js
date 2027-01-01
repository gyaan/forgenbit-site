const form = $input.first().json;
// Pick the numbered questions out of the message you sent
const sent = String(form['The message you sent'] ?? '').replace(/\r/g, '');
const questions = sent.split(/\n\s*Thank you/)[0].split(/^\s*(?=\d+\. )/m)
  .map(part => /^(\d+)\. ([\s\S]+)$/.exec(part.trim())).filter(Boolean)
  .map(m => ({ number: Number(m[1]), text: m[2].trim() }));
if (!questions.length) throw new Error('No numbered questions found. Paste the whole message you sent.');
return [{ json: { questions, reply: String(form['The client’s reply'] ?? '').slice(0, 8000), list: questions.map(q => `${q.number}. ${q.text}`).join('\n\n') } }];
