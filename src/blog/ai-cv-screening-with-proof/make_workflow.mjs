// Builds the workflow file readers can download. Usage: node src/blog/ai-cv-screening-with-proof/make_workflow.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { prompt } from './prompt.mjs';
const src = f => readFileSync(new URL(f, import.meta.url), 'utf8').trim();
const step = (name, type, typeVersion, x, y, parameters, extra = {}) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, type, typeVersion, position: [x, y], parameters, ...extra });
const to = (node, type = 'main') => ({ [type]: [[{ node, type, index: 0 }]] });
const columns = ['cv', 'need', 'answer', 'proof'];
const keepGoing = { onError: 'continueRegularOutput' };
const nodes = [
  step('Upload CVs', 'n8n-nodes-base.formTrigger', 2.2, 0, 0, { formTitle: 'Check CVs against a job', formDescription: 'Use made-up CVs until you have tested it.', formFields: { values: [
    { fieldLabel: 'What the job needs, one per line', fieldType: 'textarea', requiredField: true },
    { fieldLabel: 'CVs', fieldType: 'file', multipleFiles: true, acceptFileTypes: '.pdf', requiredField: true }] }, options: {} }, { webhookId: 'cv-check' }),
  step('Make the table', 'n8n-nodes-base.dataTable', 1.1, 220, 0, { resource: 'table', operation: 'create', tableName: 'cv_check', columns: { column: columns.map(name => ({ name, type: 'string' })) }, options: { createIfNotExists: true } }),
  step('One item per CV', 'n8n-nodes-base.code', 2, 440, 0, { jsCode: src('split.js') }),
  step('Get the text', 'n8n-nodes-base.extractFromFile', 1.1, 660, 0, { operation: 'pdf', binaryPropertyName: 'cv', options: { joinPages: true } }, keepGoing),
  step('Read the CV', '@n8n/n8n-nodes-langchain.informationExtractor', 1.2, 880, 0, { text: '=' + prompt, schemaType: 'manual', inputSchema: src('schema.json'), options: { systemPromptTemplate: src('instructions.txt') } }, keepGoing),
  step('Claude', '@n8n/n8n-nodes-langchain.lmChatAnthropic', 1.6, 880, 220, { model: { __rl: true, mode: 'list', value: 'claude-opus-5-6', cachedResultName: 'Claude Opus 5.6' }, options: { maxTokensToSample: 16000, thinkingMode: 'adaptive', effort: 'medium' } }),
  step('Check the answers', 'n8n-nodes-base.code', 2, 1220, 0, { jsCode: src('check.js') }),
  step('Save to the table', 'n8n-nodes-base.dataTable', 1.1, 1440, 0, { resource: 'row', operation: 'insert', dataTableId: { __rl: true, mode: 'name', value: 'cv_check' }, columns: { mappingMode: 'autoMapInputData', value: null, matchingColumns: [], schema: columns.map(id => ({ id, displayName: id, required: false, defaultMatch: false, display: true, type: 'string', readOnly: false, removed: false })), attemptToConvertTypes: false, convertFieldsToString: false }, options: {} }),
];
const order = nodes.map(n => n.name).filter(n => n !== 'Claude');
const connections = Object.fromEntries(order.slice(0, -1).map((n, i) => [n, to(order[i + 1])]));
connections.Claude = to('Read the CV', 'ai_languageModel');
writeFileSync(new URL('../../../assets/blog/cv-check.workflow.json', import.meta.url), JSON.stringify({ name: 'CV check with proof', nodes, connections, settings: { executionOrder: 'v1' }, active: false }, null, 1) + '\n');
