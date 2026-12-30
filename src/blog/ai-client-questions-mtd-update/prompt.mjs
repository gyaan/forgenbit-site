// The text sent to AI, shown in the post and used in the workflow
export const ask = `Business: {{ $json.business }}

Payments (id | date | bank description | direction | amount):
{{ $json.list }}`;
export const match = `Questions:
{{ $json.list }}

<reply>
{{ $json.reply }}
</reply>`;
