const mail = $('Find the invoice').item.json, ai = $json.output ?? {};
const today = $now.toISODate(), latest = $now.plus({ days: 30 }).toISODate();
const plain = s => String(s ?? '').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
const words = String(ai.words ?? '').trim();
const real = plain(words).length > 1 && plain(mail.reply).includes(plain(words));   // did they really write this?
const dateOk = /^\d{4}-\d\d-\d\d$/.test(ai.payDate ?? '') && ai.payDate >= today && ai.payDate <= latest;
const row = { Invoice: mail.invoice, Status: 'Needs you', 'Pause until': '' };
let note = 'Read this reply yourself.';

if (!mail.sure) note = 'This reply is about more than one invoice. Read it yourself.';
else if (!real) note = 'AI could not show the words it relied on. Read this reply yourself.';
else if (ai.meaning === 'automatic') { row.Status = mail.status; delete row['Pause until']; note = 'Automatic reply. Nothing changed.'; }
else if (ai.meaning === 'promise' && dateOk) { row.Status = 'Promised'; row['Pause until'] = ai.payDate; note = 'Reminders wait until this date.'; }
else if (ai.meaning === 'promise') note = 'They promise to pay, but the date is missing, past or over 30 days away.';
else if (ai.meaning === 'paid') { row.Status = 'Check bank'; note = 'They say it is paid. Look in your bank, then write Paid.'; }
else if (ai.meaning === 'dispute') { row.Status = 'Disputed'; note = 'They say something is wrong. Call them.'; }
else if (ai.meaning === 'question') note = 'They asked for something.';

// Once an invoice is with a person, only a person moves it on
if (!['Unpaid', 'Promised'].includes(mail.status)) { row.Status = mail.status; delete row['Pause until']; note = 'New reply. ' + note; }
if (mail.lastReminder === today) note += ' If today’s reminder is still in Drafts, delete it.';
row.Note = `${today}: ${note}` + (real ? ` “${words}”` : '');
return { json: row };
