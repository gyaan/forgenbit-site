// Your price list: product, material, size, price for one piece.
const PRICES = [
  ['Ball valve', 'SS304', '1 inch', 780],
  ['Ball valve', 'SS304', '2 inch', 1950],
  ['Ball valve', 'Brass', '1 inch', 590],
  ['Flange', 'MS', '2 inch', 310],
  ['Flange', 'SS304', '2 inch', 980],
];
const TAX = 18; // percent
const money = n => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const read = $json.output;
if (!read.isEnquiry) return null; // not an enquiry, so no draft

const lines = [], questions = [], unknown = [];
let total = 0;
for (const item of read.items) {
  const { product, material, size, quantity } = item;
  const missing = Object.entries({ product, material, size }).filter(([, v]) => v === 'not stated').map(([k]) => k);
  if (!Number.isInteger(quantity) || quantity < 1) missing.push('quantity');
  const row = PRICES.find(p => p[0] === product && p[1] === material && p[2] === size);

  if ([product, material, size].includes('other')) unknown.push(item.asWritten);
  else if (missing.length) questions.push(`${item.asWritten}: ${missing.join(', ')}?`);
  else if (!row) unknown.push(item.asWritten);
  else {
    const amount = Math.round(row[3] * quantity * 100) / 100;
    total += amount;
    lines.push(`${product}, ${material}, ${size}: ${quantity} x ${money(row[3])} = ${money(amount)}`);
  }
}

const parts = [];
if (unknown.length || !read.items.length) parts.push('We are checking these and will come back to you:\n' + (unknown.join('\n') || 'your request'));
if (questions.length) parts.push('Please tell us:\n' + questions.join('\n'));
const complete = !parts.length;
if (lines.length) {
  const tax = Math.round(total * TAX) / 100;
  parts.unshift(lines.join('\n') + (complete ? `\n\nTotal: ${money(total)}\nTax at ${TAX}%: ${money(tax)}\nTo pay: ${money(total + tax)}` : ''));
}

return { json: {
  subject: complete ? 'Your quotation' : 'Your enquiry',
  message: `Hello ${read.customerName || 'there'},\n\nThank you for your enquiry.\n\n${parts.join('\n\n')}\n\nRegards,\nYour company name`,
} };
