// The ten automation demos shown on /demos/. Keep the order: it matches the demo numbers in our own notes.
//
// id       short and unique; it becomes the link /demos/#id and the picture assets/demos/<id>.webp
// w, h     size of that picture. It shows the workflow itself. Don't use a picture with sample AI answers: they are not real AI output
// who      who has this problem
// title    the result, in the reader's words
// short    a few words for the list at the top
// problem  the everyday problem, with no figures unless there is a source
// build    what the demo does today. Leave out anything it does not do yet
// person   what a person still decides
// steps    five steps as [text, who does it]: 'AI', 'Fixed rules', 'A person', or a plain label for anything else
// href     optional: a public page where a visitor can try it

export const demos = [
  { id: 'quotation', w: 1370, h: 515, who: 'Distributors and suppliers', short: 'Enquiry to quotation',
    title: 'Turn a messy enquiry into a quotation',
    problem: 'Enquiries arrive half finished, in English, Hindi or both. Someone has to work out the items, look up each price, add the discount and GST, and type it all into a quotation.',
    build: 'AI reads the item, material, size and quantity. Fixed rules take the price from your list and work out the discount and GST. If a detail is missing, it asks the customer. If the product isn’t on the list, it passes the enquiry to a person.',
    person: 'You change or approve every quotation before the customer gets the PDF. AI never sets a price.',
    steps: [['Enquiry arrives', 'Customer'], ['Read the items and sizes', 'AI'], ['Find the price, add GST', 'Fixed rules'], ['Change or approve', 'A person'], ['Send the PDF quotation', 'Automatic']] },
  { id: 'lead-follow-up', w: 878, h: 684, who: 'Any business with a website form', short: 'Lead follow-up',
    title: 'Reply to every website enquiry, then follow up',
    problem: 'An enquiry comes in during a busy day. By the time someone remembers to answer, the customer has gone elsewhere.',
    build: 'It saves the enquiry, replies straight away and follows up after two days and again after five. It stops as soon as the person answers. This one runs on fixed rules and uses no AI.',
    person: 'Your team takes over at the first answer and handles the conversation, the price and the sale.',
    steps: [['Form is filled in', 'Customer'], ['Save it, once per person', 'Fixed rules'], ['Reply straight away', 'Automatic'], ['Follow up twice, then stop', 'Fixed rules'], ['Talk to the customer', 'A person']], href: '/demos/lead-follow-up/' },
  { id: 'monday-list', w: 2200, h: 477, who: 'Distributors with regular customers', short: 'Monday call list',
    title: 'See which regular customers have gone quiet',
    problem: 'A regular customer rarely tells you they have stopped buying. The orders just stop, and nobody notices until the month’s sales are down.',
    build: 'You upload your sales register. Fixed rules compare each customer with their own usual gap between orders and list the late ones, biggest first. AI reads your salesperson’s notes and drafts a message for each call.',
    person: 'Your team checks each message and makes the call. Customers with an open complaint are marked for the owner to call first.',
    steps: [['Upload the sales register', 'A person'], ['Find who is late', 'Fixed rules'], ['Read notes, draft a message', 'AI'], ['Check the draft', 'Fixed rules'], ['Make the call', 'A person']] },
  { id: 'coaching', w: 2200, h: 452, who: 'Coaching classes', short: 'Coaching questions',
    title: 'Answer students’ questions and book demo classes',
    problem: 'Students and parents ask about fees, timings and batches all day and late into the evening. The office repeats the same answers, and some questions wait until morning.',
    build: 'A website chat answers in English or Hindi, using a list your staff approved. It books a free demo class, and passes anything not on the list to staff.',
    person: 'Your staff write the answers and set the fees. Discounts and unusual questions go to a counsellor.',
    steps: [['Student asks in the chat', 'Student'], ['Find the approved answer', 'AI'], ['Check fees and free seats', 'Fixed rules'], ['Reply or book a seat', 'Automatic'], ['Handle everything else', 'A person']] },
  { id: 'clinic', w: 2200, h: 1896, who: 'Clinics and salons', short: 'Clinic appointments',
    title: 'Fill the appointment when a patient cancels',
    problem: 'A patient cancels the day before. Reception is busy, nobody phones the waiting list and the chair stays empty.',
    build: 'Patients get a reminder and answer in their own words. AI works out if they mean yes, cancel or change. A cancelled time is offered to the waiting list, one person at a time.',
    person: 'Reception handles anything medical or urgent. AI gives no medical advice, and the clinic approves the wording of every message.',
    steps: [['Send the reminder', 'Automatic'], ['Read the patient’s answer', 'AI'], ['Update the diary', 'Fixed rules'], ['Offer an empty time', 'Fixed rules'], ['Handle medical questions', 'A person']] },
  { id: 'late-invoices', w: 1996, h: 1972, who: 'Agencies and service firms', short: 'Late invoice reminders',
    title: 'Chase late invoices, and stop when they reply',
    problem: 'Chasing money is awkward, so it gets put off. An ordinary reminder tool can make it worse by writing again after the customer has already answered.',
    build: 'Fixed rules decide who is due a reminder and how firm it should be, and AI writes it. When the customer replies, AI works out what they mean. A promise to pay pauses the reminders, and a dispute stops them.',
    person: 'You approve every email, phone the customer after three reminders and check the bank yourself. AI never marks an invoice as paid.',
    steps: [['Find the late invoices', 'Fixed rules'], ['Draft the reminder', 'AI'], ['Edit, approve or skip', 'A person'], ['Read the customer’s reply', 'AI'], ['Pause, stop or tell you', 'Fixed rules']] },
  { id: 'store-emails', w: 2200, h: 947, who: 'Online shops', short: 'Online store emails',
    title: 'Clear the “where is my order?” inbox',
    problem: 'Late parcels, returns and refund questions fill the inbox. Each reply means finding the order and checking the shop’s rules first.',
    build: 'AI reads each email and works out what the customer wants. Fixed rules find the order and decide if a return is allowed. AI then writes the reply, with urgent emails at the top.',
    person: 'Your staff edit, approve or hold every reply. The refund and return rules are yours, not AI’s.',
    steps: [['Read the email', 'AI'], ['Find the order', 'Fixed rules'], ['Apply your return rules', 'Fixed rules'], ['Write the reply', 'AI'], ['Edit, approve or hold', 'A person']] },
  { id: 'cv-reading', w: 2156, h: 1074, who: 'Recruiters', short: 'CV reading',
    title: 'Find what the job needs in a pile of CVs',
    problem: 'Checking every CV for the same six requirements is slow, and by the thirtieth it is easy to miss something.',
    build: 'You list what the job needs and upload the CVs. AI looks for each requirement and shows the exact words from the CV. Fixed rules check that those words are really there. Scans it can’t read are left for a person.',
    person: 'You decide who to interview. It gives no score or ranking, and rejects nobody.',
    steps: [['List needs, upload CVs', 'A person'], ['Find each requirement', 'AI'], ['Check it against the CV', 'Fixed rules'], ['Show the exact words', 'Automatic'], ['Decide who to interview', 'A person']] },
  { id: 'review-replies', w: 2200, h: 919, who: 'Hotels and restaurants', short: 'Review replies',
    title: 'Answer every review, with serious ones first',
    problem: 'Reviews pile up unanswered. A guest who fell ill can sit unnoticed below ten nice comments, and a five-star review can hide a safety problem.',
    build: 'AI reads each review and drafts a reply in the guest’s language. Serious complaints go to the top and get your own standard reply, not one written by AI. A draft that mentions money or something free gets a warning.',
    person: 'Your team edits and approves each reply, or takes it over. The demo doesn’t post to review sites.',
    steps: [['New review comes in', 'Guest'], ['Read it, draft a reply', 'AI'], ['Move serious ones to the top', 'Fixed rules'], ['Warn about risky drafts', 'Fixed rules'], ['Edit, approve or take over', 'A person']] },
  { id: 'branch-summary', w: 2200, h: 541, who: 'Owners with several branches', short: 'Daily branch summary',
    title: 'Get one daily summary from all your branches',
    problem: 'Each manager sends the day’s sales in their own style. The owner adds it up by hand and tries to remember who hasn’t reported.',
    build: 'You paste in the messages as they are. AI finds the figures and fixed rules add them up. The summary shows the total, who hasn’t reported, what doesn’t add up and which branch is well below its usual sales.',
    person: 'You decide which branch to call and what to do. Any figure that isn’t in the manager’s message is left out for you to check.',
    steps: [['Managers send their figures', 'Branches'], ['Find the figures', 'AI'], ['Check and add them up', 'Fixed rules'], ['Write a short note', 'AI'], ['Decide who to call', 'A person']] },
];
