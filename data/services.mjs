// Each entry addresses a different buying decision. Outcomes describe intended value.
export const services = [
  {
    slug: 'ai-agent-development', name: 'AI Agent Development', icon: 'agent',
    intent: 'Commission a custom AI agent for a bounded business task.',
    intro: 'Build task-specific agents that use your tools and work within clear boundaries.',
    problem: 'Staff switch between applications to complete the same multi-step tasks. An inquiry may need a policy lookup, a CRM check, and a draft reply before anyone can act.',
    value: 'Give an operator one reviewable recommendation with the evidence and actions behind it.',
    solution: 'Define which decisions the agent may make, which tools it may call, and when to stop. Begin with read access and drafts. Introduce write access only after the team has tested the decisions it would authorize.',
    uses: [
      ['Qualify incoming leads', 'Read an inquiry, compare it with agreed fit criteria, and flag missing details for the sales owner.'],
      ['Prepare an operations handoff', 'Collect information from approved systems and produce a short brief with links to the source records.'],
      ['Triage exceptions', 'Suggest the next owner when a case falls outside standard rules. A named operator can accept or change the recommendation.']
    ],
    steps: ['Choose a single decision and document examples of good, uncertain, and unacceptable outcomes.', 'Connect only the required tools. Define permissions, spending limits, context, and approval points.', 'Replay representative cases, inspect tool calls, and agree on stop conditions before a supervised pilot.'],
    limits: 'Model output can vary. Missing context, stale source data, or an unavailable tool should pause the task. Predictable calculations and fixed routing rules belong in ordinary code.',
    faqs: [['Can the agent change records?', 'Yes, when the destination supports scoped write access. For consequential updates we design a preview, approval step, and audit record.'], ['How do we evaluate an agent?', 'Build a small agreed test set, review the proposed actions as well as the answer, and track when the agent should have escalated.']],
    study: 'lead-qualification', note: 'The sales operations brief shows how fit criteria and review ownership would shape an agent.'
  },
  {
    slug: 'n8n-workflow-automation', name: 'n8n Workflow Automation', icon: 'route',
    intent: 'Hire an n8n workflow developer to connect existing business tools.',
    intro: 'Connect routine steps across your tools, from intake through approvals and handoffs.',
    problem: 'A single inquiry can trigger manual CRM entry, a welcome email, an onboarding checklist, and a reporting update. If one step fails, two teams can end up working from different records.',
    value: 'Reduce re-entry and give each exception a clear owner, with a record of which steps completed.',
    solution: 'Use n8n to coordinate triggers, rules, and API calls. Keep a stable identifier for each item so a retry can resume safely. Add AI for unstructured inputs, such as a free-text inquiry, and use explicit rules for approvals and updates.',
    uses: [
      ['CRM and lead qualification', 'Accept a form webhook, match the contact, classify the request, and queue a suggested follow-up email for the account owner.'],
      ['Customer onboarding and email', 'Start an onboarding checklist after an approved deal change. Send the welcome email once and route missing account details to an operator.'],
      ['Document processing', 'Extract agreed fields from an incoming document, validate required values, and request human approval before posting a record.'],
      ['Internal operations and reporting', 'Collect daily records through APIs, reconcile totals against the source, and deliver a report with a separate list of incomplete items.']
    ],
    steps: ['Map the trigger, source of truth, record IDs, and business owner for each handoff.', 'Check webhook authentication, API permissions, connector support, rate limits, and retry behavior across systems.', 'Test duplicate events, partial failures, and approval timeouts. Assign an owner for the queue and agree how to replay an item.'],
    limits: 'A connector still depends on the underlying API and account plan. For self-hosted n8n, budget for hosting, updates, backups, credentials, and monitoring. Review edition and licensing requirements against the intended deployment.',
    faqs: [['Can we keep a person in the approval loop?', 'Yes. Pause before a sensitive action, show the reviewer the proposed change, and store the decision. Define what happens if the approval expires.'], ['Can n8n orchestrate custom APIs or AI services?', 'Where the API supports the required operation, a workflow can call it and validate the response. A custom Python service can handle transformations that are difficult to maintain in a visual workflow.']],
    study: 'document-processing', note: 'The document processing brief describes the proposed validation and review steps before an export.',
    reference: ['n8n self-hosting documentation','https://docs.n8n.io/hosting/']
  },
  {
    slug: 'ai-voice-calling-agents', name: 'AI Voice and Calling Agent Development', icon: 'headset',
    intent: 'Scope a voice agent for appointment booking, call intake, or approved follow-up.',
    intro: 'Design calling agents that answer routine questions, book appointments, and transfer sensitive calls to a person.',
    problem: 'Front-desk staff interrupt live conversations to answer availability questions. When a caller cannot get an answer, the next person often has to collect the same details again.',
    value: 'Handle routine intake consistently and give staff the context needed to take over a call.',
    solution: 'Connect a telephone provider, speech services, an approved knowledge source, and your calendar or CRM. Define what the agent can say, what it may change, and how callers reach a person.',
    uses: [
      ['Inbound support and voice knowledge assistants', 'Answer from approved material, explain when information is missing, and transfer the caller with a short summary.'],
      ['Appointment booking', 'Read live availability, confirm the service and time zone aloud, and announce a booking only after the calendar accepts the write.'],
      ['Lead qualification and customer follow-up', 'Collect agreed fields for a CRM record. For outbound calls, check the permitted purpose, recorded consent, calling window, and suppression list before dialing.'],
      ['Call summaries and transcription', 'Where authorized, attach a minimal summary to the correct record. Limit access and retention for recordings and transcripts separately.']
    ],
    steps: ['Define the call purpose and destinations. Review applicable calling and privacy rules with the business, including consent, AI disclosure, recording permissions, and opt-outs.', 'Configure the AI introduction, permission checks, human transfer, and fallback callback queue. Connect the CRM and calendar through APIs or n8n.', 'Test declined recording, opt-outs, interruptions, unavailable staff, and conflicting slots. Rehearse the manual handoff before a limited pilot.'],
    limits: 'Noise, accents, latency, and ambiguous dates affect recognition. Multilingual coverage depends on the selected services and representative testing in each language. Telephone numbers, call minutes, transcription, speech, and model APIs can incur charges.',
    faqs: [['What happens if a caller wants a human?', 'Give the caller a transfer option. If a human is unavailable, ask permission for a callback, log the request, and tell the caller what will happen next.'], ['How are permission changes handled?', 'Keep consent linked to purpose and channel. Honor opt-outs in the dialing workflow and CRM. If recording permission is declined, follow an approved unrecorded path or transfer the call.']],
    study: 'lead-qualification', note: 'The related inquiry qualification brief covers CRM handoff and review. Voice and telephone integration are outside that prototype.'
  },
  {
    slug: 'rag-development', name: 'RAG and Knowledge Assistant Development', icon: 'book',
    intent: 'Build a permission-aware assistant for internal business knowledge.',
    intro: 'Find answers in approved documents, with references back to the original source.',
    problem: 'Business knowledge is scattered across files, wikis, and shared drives. A plausible answer from an outdated policy can be harder to spot than a missing answer.',
    value: 'Help staff find the guidance they can use and check the source before applying it.',
    solution: 'Retrieval-augmented generation (RAG) finds relevant passages before drafting an answer. Keep version, owner, and access information with the passages so the assistant can cite a source the employee can open.',
    uses: [['Internal policy lookup','Find the relevant leave or expenses policy and link to its current revision.'],['Product knowledge','Help a support specialist find instructions matched to the customer’s product version.'],['Onboarding','Point new staff to the approved procedure and identify questions the documentation leaves unanswered.']],
    steps: ['Inventory sources, permissions, update frequency, and content owners.', 'Index a limited collection and apply user access rules before retrieval.', 'Test answered, unanswerable, restricted, and outdated questions, then agree on a refresh and deletion process.'],
    limits: 'Retrieval cannot resolve conflicting policies without an owner. Scans and tables may need separate extraction. Permission changes must reach the search index before the assistant can safely serve affected content.',
    faqs: [['Do we need to train a model on our documents?', 'A retrieval-based assistant can use an external index of approved documents at question time. The choice of model and processing location depends on privacy and quality requirements.'],['How do you check citations?', 'Review whether the cited passage actually supports the answer, whether the user is permitted to see it, and whether it is the current version.']],
    study: 'customer-support', note: 'The support brief explores source-backed policy answers and escalation when the policy is silent.'
  },
  {
    slug: 'ai-customer-support-automation', name: 'AI Customer Support Automation', icon: 'chat',
    intent: 'Automate recurring support requests with safe escalation.',
    intro: 'Give customers timely answers and route complex requests to the right person.',
    problem: 'Recurring questions crowd the support queue and slow down responses. Billing disputes and account exceptions need a different path from routine policy lookups.',
    value: 'Give specialists more time for cases requiring judgment while keeping routine answers consistent.',
    solution: 'Start inside the help desk with assisted drafting. Use approved policy articles and pass uncertainty, sensitive topics, or a customer’s request for a person to the right queue.',
    uses: [['Policy questions','Suggest replies with the applicable source and a review option.'],['Ticket triage','Categorize a request, identify the right queue, and attach a concise summary.'],['Agent assistance','Gather relevant context for a specialist while keeping account-specific actions under human control.']],
    steps: ['Review redacted tickets and identify topics suitable for assistance.', 'Map the help desk, knowledge base, authentication needs, and escalation owners.', 'Compare drafts to approved answers and run a limited pilot with human review before considering direct replies.'],
    limits: 'Refunds, identity questions, and sensitive account changes need agreed controls. Outdated articles can lead to confident errors. Escalation quality matters alongside answer quality.',
    faqs: [['Can we start without customer-facing replies?', 'Yes. An agent-assist pilot lets staff edit drafts and identify gaps before customers see an automated answer.'],['How will we measure usefulness?', 'Review correctness and routing quality on representative tickets, then measure handling time alongside reopen rates and customer complaints.']],
    study: 'customer-support', note: 'The support system brief lays out the planned answer and escalation paths using synthetic requests.'
  },
  {
    slug: 'custom-ai-engineering', name: 'Custom AI Engineering and Integration', icon: 'plug',
    intent: 'Integrate a custom AI component into existing production systems.',
    intro: 'Connect model services, APIs, and business systems with testing, monitoring, and a deployment plan.',
    problem: 'A prototype can work on sample inputs and still fail when data formats change, traffic rises, or a downstream service becomes unavailable.',
    value: 'Give the operations team a maintainable integration with observable failures and a recovery path.',
    solution: 'Design the interface around the business record, its owner, and the service that is allowed to change it. Use Python and FastAPI where a custom API is warranted, and integrate databases and existing tools through documented contracts.',
    uses: [['LLM integration','Add summarization or extraction to an existing application with validated inputs and outputs.'],['Context engineering','Select and version the instructions, evidence, and tool access provided for each task.'],['Deployment and maintenance','Package a service with Docker where appropriate, set up monitoring, and define rollback and incident ownership.']],
    steps: ['Agree on the API contract, data boundaries, deployment target, and service owner.', 'Implement and test with representative records, including timeouts and malformed responses.', 'Apply LLMOps or MLOps practices appropriate to the component, including version tracking, evaluation, and rollback before release.'],
    limits: 'Latency and cost depend on traffic, hosting, and provider limits. A stable integration also needs a plan for schema changes, model updates, and maintenance after launch.',
    faqs: [['Can you integrate with a legacy application?', 'Discovery checks for a supported API, file exchange, or database interface. Access permissions and the ability to test safely determine the feasible scope.'],['What does the handover include?', 'Agree on deployment instructions, monitoring signals, recovery procedures, and ownership of ongoing changes during scoping.']],
    study: 'document-processing', note: 'The document processing brief illustrates schema validation, exception review, and a controlled export.'
  }
];
