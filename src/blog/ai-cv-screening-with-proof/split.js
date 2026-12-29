// One item for each CV, with the job's needs beside it
const form = $('Upload CVs').first();
const needs = form.json['What the job needs, one per line']
  .split('\n').map(line => line.trim()).filter(Boolean);

return Object.values(form.binary)
  .map(file => ({ json: { cv: file.fileName, needs }, binary: { cv: file } }));
