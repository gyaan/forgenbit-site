const form = $('Upload the statement').first().json;
const clean = s => String(s ?? '').trim();
// "£1,200.00" becomes 1200
const amount = s => Math.abs(Number(clean(s).replace(/[^\d.-]/g, ''))) || 0;

// Each line you typed, such as: ROYAL MAIL = Postage
const known = clean(form['Payees you already know']).split('\n')
  .map(line => line.split('=').map(clean))
  .filter(([payee, category]) => payee.length > 2 && category);

const sorted = [], unclear = [], skipped = [];
$input.all().forEach(({ json: row }, i) => {
  const date = clean(row.Date), what = clean(row.Description);
  const paidOut = amount(row['Money out']), paidIn = amount(row['Money in']);
  if (!date || !what || Boolean(paidOut) === Boolean(paidIn)) return skipped.push(`Row ${i + 2} of the file`);
  const payment = { date, what, amount: paidOut || paidIn, way: paidOut ? 'paid out' : 'received' };
  const match = known.find(([payee]) => what.toUpperCase().includes(payee.toUpperCase()));
  if (match) sorted.push({ ...payment, category: match[1] });
  else unclear.push({ ...payment, id: 'P' + (unclear.length + 1) });
});

return [{ json: {
  contact: clean(form['Client’s first name']), business: clean(form['Business name']),
  sorted, unclear, skipped,
  // AI sees only the payments your list did not explain
  list: unclear.map(p => `${p.id} | ${p.date} | ${p.what} | ${p.way} | ${p.amount.toFixed(2)}`).join('\n'),
} }];
