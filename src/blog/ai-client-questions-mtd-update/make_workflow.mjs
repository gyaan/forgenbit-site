// Builds the workflow and sample files readers can download. Usage: node src/blog/ai-client-questions-mtd-update/make_workflow.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { ask, match } from './prompt.mjs';
const src = f => readFileSync(new URL(f, import.meta.url), 'utf8').trim();
const out = f => new URL('../../../assets/blog/' + f, import.meta.url);
const step = (name, type, typeVersion, x, y, parameters, extra = {}) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, type, typeVersion, position: [x, y], parameters, ...extra });
const to = (node, type = 'main') => ({ node, type, index: 0 });
const form = (name, y, id, formTitle, formDescription, values) => step(name, 'n8n-nodes-base.formTrigger', 2.2, 0, y, { formTitle, formDescription, formFields: { values }, options: {} }, { webhookId: id });
const read = (name, x, y, text, schema, instructions) => step(name, '@n8n/n8n-nodes-langchain.informationExtractor', 1.2, x, y, { text: '=' + text, schemaType: 'manual', inputSchema: src(schema), options: { systemPromptTemplate: src(instructions) } }, { onError: 'continueRegularOutput' });
const show = (name, x, y) => step(name, 'n8n-nodes-base.form', 1, x, y, { operation: 'completion', respondWith: 'showText', responseText: '={{ $json.page }}', options: {} }, { webhookId: name.toLowerCase().replace(/ /g, '-') });
const text = fieldLabel => ({ fieldLabel, requiredField: true }), area = (fieldLabel, more = {}) => ({ fieldLabel, fieldType: 'textarea', requiredField: true, ...more });
const nodes = [
  form('Upload the statement', 0, 'client-questions-ask', 'Unclear payments', 'Use the sample file until you have tested it.', [text('Client’s first name'), text('Business name'),
    area('Payees you already know', { placeholder: 'ROYAL MAIL = Postage' }), { fieldLabel: 'Statement', fieldType: 'file', multipleFiles: false, acceptFileTypes: '.csv', requiredField: true }]),
  step('Get the rows', 'n8n-nodes-base.extractFromFile', 1.1, 220, 0, { operation: 'csv', binaryPropertyName: 'Statement', options: {} }),
  step('Sort the payments', 'n8n-nodes-base.code', 2, 440, 0, { jsCode: src('sort.js') }),
  step('Anything to ask?', 'n8n-nodes-base.if', 2.2, 660, 0, { conditions: { options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 2 }, combinator: 'and', conditions: [{ id: 'ask', leftValue: '={{ $json.unclear.length }}', rightValue: 0, operator: { type: 'number', operation: 'gt' } }] }, options: {} }),
  read('Word the questions', 880, -80, ask, 'schema.json', 'instructions.txt'),
  step('Write the message', 'n8n-nodes-base.code', 2, 1220, 0, { jsCode: src('message.js') }),
  show('Show the message', 1440, 0),
  form('Paste the reply', 420, 'client-questions-reply', 'The client’s reply', 'Paste the whole message you sent and the whole reply.', [area('The message you sent'), area('The client’s reply')]),
  step('Find the questions', 'n8n-nodes-base.code', 2, 220, 420, { jsCode: src('questions.js') }),
  read('Match the answers', 880, 420, match, 'schema-reply.json', 'instructions-reply.txt'),
  step('Check the answers', 'n8n-nodes-base.code', 2, 1220, 420, { jsCode: src('answers.js') }),
  show('Show the answers', 1440, 420),
  step('Claude', '@n8n/n8n-nodes-langchain.lmChatAnthropic', 1.6, 880, 180, { model: { __rl: true, mode: 'list', value: 'claude-opus-5-6', cachedResultName: 'Claude Opus 5.6' }, options: { maxTokensToSample: 8000, thinkingMode: 'adaptive', effort: 'low' } }),
];
const chain = (...n) => Object.fromEntries(n.slice(0, -1).map((a, i) => [a, { main: [[to(n[i + 1])]] }]));
const connections = {
  ...chain('Upload the statement', 'Get the rows', 'Sort the payments', 'Anything to ask?'),
  'Anything to ask?': { main: [[to('Word the questions')], [to('Write the message')]] },
  ...chain('Word the questions', 'Write the message', 'Show the message'),
  ...chain('Paste the reply', 'Find the questions', 'Match the answers', 'Check the answers', 'Show the answers'),
  Claude: { ai_languageModel: [[to('Word the questions', 'ai_languageModel'), to('Match the answers', 'ai_languageModel')]] },
};
writeFileSync(out('client-questions.workflow.json'), JSON.stringify({ name: 'Client questions from a bank statement', nodes, connections, settings: { executionOrder: 'v1' }, active: false }, null, 1) + '\n');
writeFileSync(out('client-questions-sample.csv'), src('sample.csv') + '\n');
