// Keep publication dates stable when rebuilding the site.
export const articles = [
  {
    slug: 'designing-retry-safe-n8n-workflows', title: 'What happens when an n8n workflow runs twice?',
    description: 'Use a customer onboarding example to plan duplicate detection, safe retries, and human review before connecting a live CRM.',
    topic: 'Workflow design', date: '2026-12-13', service: 'n8n-workflow-automation',
    intro: 'A new customer signs a contract. Your workflow creates their account, sends a welcome email, and schedules an onboarding call. The email service times out. Before anyone presses retry, the team needs to answer one question. Which of those actions already happened?',
    sections: [
      ['Give the event a stable identity', ['Use the source system’s deal identifier and the event that made it eligible for onboarding. Customer names and email addresses are poor substitutes. They can change, and one customer can sign several contracts.', 'For a first pilot, draw a row for each event and a column for each consequential action. Ask a colleague to explain from that row whether the account exists, the email went out, and a call has been scheduled. Any guess points to a missing receipt.']],
      ['Decide what can safely be repeated', ['Looking up an account generally has different consequences from sending a second email. Where the destination supports a unique external identifier or an idempotency key, reuse it across attempts. A local completed flag alone leaves a gap if the external action succeeds just before the workflow loses its connection.', 'For the email timeout, check the provider’s delivery record if one is available. If the outcome is ambiguous and a second send would confuse the customer, route the item to a person with the event ID and last confirmed step.']],
      ['Make the review queue actionable', ['The reviewer needs the customer reference, proposed action, underlying evidence, and a clear choice. In this example, the choice is to confirm delivery, approve a resend, or hold the case. Record both the decision and the person responsible.', 'Agree on what happens while an item waits. Someone should own aged exceptions, and the sales team should be able to see that onboarding has paused.']],
      ['Run a failure rehearsal', ['In a test workspace, replay a duplicate contract event, interrupt the flow after account creation, and simulate an email timeout. For each case, compare the actual destination records with the expected result.', 'A useful acceptance criterion is concrete. The same contract produces one customer account. Any uncertain email is visible to an operator. Expand the automation only after the people who handle exceptions can explain how to recover.']]
    ]
  },
  {
    slug: 'voice-agent-appointment-booking', title: 'When should a voice agent confirm an appointment?',
    description: 'A practical guide to handling time zones, calendar conflicts, confirmation, and human handoff in a voice booking pilot.',
    topic: 'Voice operations', date: '2026-12-13', service: 'ai-voice-calling-agents',
    intro: 'A caller asks for “next Friday afternoon.” The agent finds a free appointment at three. Between that lookup and the caller saying yes, another appointment takes the slot. A trustworthy booking flow has to handle that moment well.',
    sections: [
      ['Agree on what makes a slot bookable', ['Availability may depend on the service duration, staff qualification, location, and a buffer between appointments. Decide which calendar owns each rule. A free block on one person’s schedule may still conflict with a shared room.', 'Repeat the full date, local time, time zone, and location before asking for confirmation. Cover corrections such as “I meant the following Friday” in your pilot examples.']],
      ['Treat the calendar as the booking authority', ['After the caller agrees, request the booking through the scheduling system and wait for its result. Read back the confirmed details only when that system accepts the appointment. Store the booking reference with the call outcome.', 'If the slot is taken, offer an alternative from a fresh lookup. If a write times out, reconcile against the calendar before attempting a second write. Where confirmation is unavailable, offer a staff callback and record the request as pending.']],
      ['Give the caller a practical exit', ['Introduce the AI assistant and offer a route to a person. Before enabling recording or transcription, agree on the permission checks for the caller’s location and the business purpose. Document how an unrecorded call or a human transfer will work.', 'A handoff should include the requested service, time preference, and any confirmed booking reference. Staff should be able to see whether the caller agreed to a callback. Avoid passing along unnecessary personal details.']],
      ['Test conversations at the edges', ['Use representative calls with interruptions, background noise, a corrected name, an unavailable human agent, and a slot taken during the conversation. Test each supported language separately with a fluent reviewer.', 'Compare what the caller heard with the calendar and CRM records. A completed call with an unconfirmed appointment is an unresolved request. Give that outcome an owner before expanding the pilot.']]
    ]
  }
];
