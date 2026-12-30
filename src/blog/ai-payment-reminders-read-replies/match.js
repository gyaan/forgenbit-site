const open = $input.all().map(i => i.json).filter(i => i.Invoice && i.Status !== 'Paid');
const clean = s => String(s ?? '').trim().toLowerCase();
const mentions = (text, invoice) => new RegExp('(^|[^a-z0-9])' + clean(invoice).replace(/[^a-z0-9]/g, '\\$&') + '($|[^a-z0-9])').test(clean(text));
// Keep what the customer wrote now, not the older emails copied below it
const newest = text => String(text ?? '').split(/^(?:>|On .{5,200}wrote:|-+ ?Original Message|From: )/ms)[0].trim().slice(0, 3000);
// The next 45 days, so AI looks a date up instead of working it out
const calendar = Array.from({ length: 45 }, (_, n) => $now.plus({ days: n }).setLocale('en').toFormat('cccc yyyy-MM-dd') + (n ? '' : ' (today)')).join('\n');

const found = {};
const emails = $('A reply arrives').all().map(e => e.json).sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
for (const mail of emails) {
  // Same sender, and our invoice number is in the email. Every other email is left alone and never reaches AI
  const about = open.filter(i => clean(i.Email) === clean(mail.from?.value?.[0]?.address) && mentions(mail.subject + '\n' + newest(mail.text), i.Invoice));
  for (const i of about) {
    found[i.Invoice] ??= { invoice: i.Invoice, status: i.Status || 'Unpaid', lastReminder: i['Last reminder'] || '', sure: true, reply: '', calendar };
    found[i.Invoice].sure &&= about.length === 1;
    found[i.Invoice].reply += (found[i.Invoice].reply ? '\n\n' : '') + newest(mail.text);
  }
}
return Object.values(found).map(json => ({ json }));
