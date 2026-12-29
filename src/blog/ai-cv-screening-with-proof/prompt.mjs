// The text sent to AI for each CV, shown in the post and used in the workflow
export const prompt = `Requirements:
{{ $('One item per CV').item.json.needs.map((need, i) => (i + 1) + '. ' + need).join('\\n') }}

<cv>
{{ $json.text }}
</cv>`;
