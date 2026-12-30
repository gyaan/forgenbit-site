// Change these to suit your business
const SIGN = 'Brightline Supplies';      // your company's name
const DAYS_LATE = [1, 7, 14];            // days late for reminder 1, 2 and 3
const GAP = 5;                           // at least this many days between reminders
const money = n => '₹' + Number(n).toLocaleString('en-IN');
const ASK = [
  'It may have been missed, so this is a quick reminder.',
  'This is our second reminder. Which date can we expect the payment?',
  'This is our last reminder by email. Someone from our team will call you next.',
];

const today = $now.toISODate();
const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const long = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const isDate = d => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d));
const out = [];

for (const { json: i } of $input.all()) {
  const invoice = String(i.Invoice ?? '').trim(), status = i.Status || 'Unpaid', sent = Number(i.Reminders) || 0;
  if (!invoice || !['Unpaid', 'Promised'].includes(status)) continue;
  if (!isDate(i.Due) || !(Number(i.Amount) > 0) || !i.Email) {
    out.push({ json: { draft: false, row: { Invoice: invoice, Status: 'Needs you', Note: 'Check the email, the amount (numbers only) and the due date (like 2027-01-15).' } } });
    continue;
  }
  const late = days(i.Due, today), since = isDate(i['Last reminder']) ? days(i['Last reminder'], today) : 999;
  const broken = status === 'Promised' && (!isDate(i['Pause until']) || today > i['Pause until']);
  if (late < 1 || (status === 'Promised' && !broken)) continue;

  if (sent >= DAYS_LATE.length) {
    if (broken || since >= GAP) out.push({ json: { draft: false, row: { Invoice: invoice, Status: 'Call them', Note: `${late} days late. All ${sent} reminders are done.` } } });
    continue;
  }
  if (!broken && (late < DAYS_LATE[sent] || since < GAP)) continue;

  const promise = broken && isDate(i['Pause until']) ? `You told us it would be paid by ${long(i['Pause until'])}, and we have not seen it yet. ` : '';
  out.push({ json: {
    draft: true, to: i.Email, subject: `Invoice ${invoice}: payment reminder`,
    message: `Dear ${i.Contact || i.Customer},\n\nInvoice ${invoice} for ${money(i.Amount)} was due on ${long(i.Due)} and is still open in our books. ${promise}${ASK[sent]}\n\nIf you have already paid, please reply with the payment date and we will check.\n\nRegards,\n${SIGN}`,
    row: { Invoice: invoice, Status: 'Unpaid', 'Pause until': '', Reminders: sent + 1, 'Last reminder': today, Note: `Reminder ${sent + 1} is in your Gmail drafts.` },
  } });
}
return out;
