// Builds the workflow file readers can download. Usage: node src/blog/ai-payment-reminders-read-replies/make_workflow.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { prompt } from './prompt.mjs';
const src = f => readFileSync(new URL(f, import.meta.url), 'utf8').trim();
const step = (name, type, typeVersion, x, y, parameters, extra = {}) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, type, typeVersion, position: [x, y], parameters, ...extra });
const link = (node, type = 'main') => ({ node, type, index: 0 });
const sheet = { documentId: { __rl: true, mode: 'url', value: '' }, sheetName: { __rl: true, mode: 'name', value: 'Invoices' } };
const columns = ['Invoice', 'Status', 'Pause until', 'Reminders', 'Last reminder', 'Note'];
const read = (name, x, y) => step(name, 'n8n-nodes-base.googleSheets', 4.7, x, y, { ...sheet, options: {} }, { executeOnce: true });
const save = (name, x, y) => step(name, 'n8n-nodes-base.googleSheets', 4.7, x, y, { operation: 'update', ...sheet,
  columns: { mappingMode: 'autoMapInputData', value: {}, matchingColumns: ['Invoice'], schema: columns.map(id => ({ id, displayName: id, required: false, defaultMatch: false, display: true, type: 'string', canBeUsedToMatch: true })), attemptToConvertTypes: false, convertFieldsToString: false }, options: { cellFormat: 'RAW' } });
const nodes = [
  step('Every morning at 9', 'n8n-nodes-base.scheduleTrigger', 1.2, 0, 0, { rule: { interval: [{ field: 'days', triggerAtHour: 9 }] } }),
  read('Get the invoices', 220, 0),
  step('Who needs a reminder?', 'n8n-nodes-base.code', 2, 440, 0, { jsCode: src('due.js') }),
  step('Is there a draft?', 'n8n-nodes-base.if', 2.2, 660, 0, { conditions: { options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 2 }, combinator: 'and', conditions: [{ id: 'draft', leftValue: '={{ $json.draft }}', rightValue: '', operator: { type: 'boolean', operation: 'true', singleValue: true } }] }, options: {} }),
  step('Save a Gmail draft', 'n8n-nodes-base.gmail', 2.2, 880, -100, { resource: 'draft', subject: '={{ $json.subject }}', emailType: 'text', message: '={{ $json.message }}', options: { sendTo: '={{ $json.to }}' } }, { webhookId: 'reminder-draft' }),
  step('The new row', 'n8n-nodes-base.code', 2, 1100, 0, { mode: 'runOnceForEachItem', jsCode: "return { json: $('Who needs a reminder?').item.json.row };" }),
  save('Update the sheet', 1320, 0),
  step('A reply arrives', 'n8n-nodes-base.gmailTrigger', 1.4, 0, 340, { pollTimes: { item: [{ mode: 'everyMinute' }] }, simple: false, filters: { q: 'in:inbox', readStatus: 'both' }, options: {} }),
  read('Get the invoices again', 220, 340),
  step('Find the invoice', 'n8n-nodes-base.code', 2, 440, 340, { jsCode: src('match.js') }),
  step('Read the reply', '@n8n/n8n-nodes-langchain.informationExtractor', 1.2, 660, 340, { text: '=' + prompt, schemaType: 'manual', inputSchema: src('schema.json'), options: { systemPromptTemplate: src('instructions.txt') } }, { onError: 'continueRegularOutput' }),
  step('Claude', '@n8n/n8n-nodes-langchain.lmChatAnthropic', 1.6, 660, 560, { model: { __rl: true, mode: 'list', value: 'claude-opus-5-6', cachedResultName: 'Claude Opus 5.6' }, options: { maxTokensToSample: 4000, thinkingMode: 'adaptive', effort: 'low' } }),
  step('Apply the rules', 'n8n-nodes-base.code', 2, 1000, 340, { mode: 'runOnceForEachItem', jsCode: src('rules.js') }),
  save('Update the sheet again', 1220, 340),
];
const chain = (...names) => Object.fromEntries(names.slice(0, -1).map((n, i) => [n, { main: [[link(names[i + 1])]] }]));
const connections = {
  ...chain('Every morning at 9', 'Get the invoices', 'Who needs a reminder?', 'Is there a draft?'),
  'Is there a draft?': { main: [[link('Save a Gmail draft')], [link('The new row')]] },
  ...chain('Save a Gmail draft', 'The new row', 'Update the sheet'),
  ...chain('A reply arrives', 'Get the invoices again', 'Find the invoice', 'Read the reply', 'Apply the rules', 'Update the sheet again'),
  Claude: { ai_languageModel: [[link('Read the reply', 'ai_languageModel')]] },
};
writeFileSync(new URL('../../../assets/blog/payment-reminders.workflow.json', import.meta.url), JSON.stringify({ name: 'Payment reminders that read the reply', nodes, connections, settings: { executionOrder: 'v1', timezone: 'Asia/Kolkata' }, active: false }, null, 1) + '\n');
