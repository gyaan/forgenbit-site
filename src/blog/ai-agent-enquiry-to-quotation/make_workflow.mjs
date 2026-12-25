// Builds the workflow file readers can download. Usage: node src/blog/ai-agent-enquiry-to-quotation/make_workflow.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const src = f => readFileSync(new URL(f, import.meta.url), 'utf8').trim();
const step = (name, type, typeVersion, x, y, parameters, extra = {}) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, type, typeVersion, position: [x, y], parameters, ...extra });
const to = (node, type = 'main') => ({ [type]: [[{ node, type, index: 0 }]] });
const nodes = [
  step('Try it with a form', 'n8n-nodes-base.formTrigger', 2.2, 0, 0, { formTitle: 'Send an enquiry', formFields: { values: [
    { fieldLabel: 'Email', fieldType: 'email', requiredField: true }, { fieldLabel: 'Message', fieldType: 'textarea', requiredField: true }] }, options: {} }, { webhookId: 'enquiry-to-quotation' }),
  step('Enquiry', 'n8n-nodes-base.set', 3.4, 220, 0, { assignments: { assignments: [
    { id: 'email', name: 'email', type: 'string', value: '={{ $json.Email }}' }, { id: 'text', name: 'text', type: 'string', value: '={{ $json.Message }}' }] }, options: {} }),
  step('Read the enquiry', '@n8n/n8n-nodes-langchain.informationExtractor', 1.2, 440, 0, { text: '={{ $json.text }}', schemaType: 'manual', inputSchema: src('schema.json'), options: { systemPromptTemplate: src('instructions.txt') } }),
  step('Claude', '@n8n/n8n-nodes-langchain.lmChatAnthropic', 1.6, 440, 220, { model: { __rl: true, mode: 'list', value: 'claude-opus-5-6', cachedResultName: 'Claude Opus 5.6' }, options: { maxTokensToSample: 8000, thinkingMode: 'adaptive', effort: 'low' } }),
  step('Work out the price', 'n8n-nodes-base.code', 2, 780, 0, { mode: 'runOnceForEachItem', jsCode: src('price.js') }),
  step('Save a Gmail draft', 'n8n-nodes-base.gmail', 2.2, 1000, 0, { resource: 'draft', subject: '={{ $json.subject }}', emailType: 'text', message: '={{ $json.message }}', options: { sendTo: "={{ $('Enquiry').item.json.email }}" } }, { webhookId: 'save-draft' }),
];
const connections = { 'Try it with a form': to('Enquiry'), Enquiry: to('Read the enquiry'), 'Read the enquiry': to('Work out the price'), 'Work out the price': to('Save a Gmail draft'), Claude: to('Read the enquiry', 'ai_languageModel') };
writeFileSync(new URL('../../../assets/blog/enquiry-to-quotation.workflow.json', import.meta.url), JSON.stringify({ name: 'Enquiry to quotation', nodes, connections, settings: { executionOrder: 'v1' }, active: false }, null, 1) + '\n');
