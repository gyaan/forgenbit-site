// The text sent to AI for each reply, shown in the post and used in the workflow
export const prompt = `Calendar:
{{ $json.calendar }}

<reply>
{{ $json.reply }}
</reply>`;
