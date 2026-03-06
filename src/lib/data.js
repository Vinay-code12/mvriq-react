// ── Agents ───────────────────────────────────────────────────────────────────
export const SEED_AGENTS = [
  {
    id: 'agent_7101kh8p1hqsepb9m4cypq2n7a4',
    name: 'New Agent Jesse',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Good Morning dear {{name}}. Jesse College wishes you good luck for your board exam. Thank you',
    prompt:
      'You are a friendly, helpful college assistant agent for Jesse College. Your job is to engage with students and parents to provide relevant information about the college. Always be warm, professional, and informative.',
    knowledge: [
      { id: 1, name: 'Jesse College FAQ', type: 'File', mode: 'Auto' },
      { id: 2, name: 'Admission Guide 2026', type: 'URL', mode: 'Manual' },
    ],
  },
  {
    id: 'agent_3701khb5pbadeextqx6gsq3q6tsk',
    name: 'Jessecollge followup1',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Hi, I am calling from Jesse College. Is this {{name}}?',
    prompt:
      'You are a follow-up agent for Jesse College. Contact students who inquired about admissions and guide them through the application process.',
    knowledge: [{ id: 3, name: 'Application Process', type: 'Text', mode: 'Auto' }],
  },
  {
    id: 'agent_9301khb8t699fsmvh3rp6aec5nkz',
    name: 'jesse college followup2',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Hello {{name}}, calling to follow up on your application to Jesse College.',
    prompt:
      'Second follow-up agent for prospective students. Focus on deadline reminders and document collection.',
    knowledge: [],
  },
  {
    id: 'agent_1401khb9wxe7em0b0srwd6etxp0t',
    name: 'jesse college final followup',
    language: 'en',
    phone: 'N/A',
    status: true,
    firstMessage: 'Hi {{name}}, this is your final reminder about Jesse College admission deadline.',
    prompt:
      'Final follow-up agent. Handle last-minute inquiries and push for commitment from prospective students.',
    knowledge: [],
  },
  {
    id: 'agent_4701khxme3tqfeqrvsj5bdnbaats',
    name: 'jesse pu college',
    language: 'en',
    phone: '917989288566',
    status: true,
    firstMessage:
      'Hi, I am Riya AI Counsellor from jesse PU & degree college. Is i am speaking to the parent of {{name}}',
    prompt:
      'You are Riya, an AI counsellor from Jesse PU & Degree College. You help parents understand the best courses for their children.',
    knowledge: [
      { id: 4, name: 'PU College Brochure', type: 'File', mode: 'Auto' },
      { id: 5, name: 'Fee Structure', type: 'File', mode: 'Manual' },
    ],
  },
]

// ── Lead Groups ───────────────────────────────────────────────────────────────
export const LEAD_GROUPS = [
  { id: 1, name: 'cbse5', contacts: 261, preview: 'TARUN, ADITRI, ...' },
  { id: 2, name: 'cbse4', contacts: 198, preview: 'OSWIN, SAMUEL, ...' },
  { id: 3, name: 'cbse 3', contacts: 447, preview: 'SHREYA, DHANUSH, ...' },
  { id: 4, name: 'cbse2', contacts: 449, preview: 'GIDEON, GUHAN, ...' },
  { id: 5, name: 'CBSE -1', contacts: 196, preview: 'MOHAMMED KHAISAR, ASIYA, ...' },
  { id: 6, name: 'Pu College data 1', contacts: 21, preview: 'MOHAMMED KHAISAR, ASIYA, ...' },
  { id: 7, name: 'ss', contacts: 1, preview: 'suhasini' },
]

// ── Call History ──────────────────────────────────────────────────────────────
export const CALL_HISTORY = [
  { id: 'conv_001', agent: 'New Agent Jesse', status: 'completed', duration: '3:42', time: '2026-03-05 09:12' },
  { id: 'conv_002', agent: 'jesse pu college', status: 'completed', duration: '5:18', time: '2026-03-05 10:44' },
  { id: 'conv_003', agent: 'Jessecollge followup1', status: 'failed', duration: '0:22', time: '2026-03-05 11:20' },
  { id: 'conv_004', agent: 'jesse college followup2', status: 'completed', duration: '4:01', time: '2026-03-05 14:05' },
  { id: 'conv_005', agent: 'jesse college final followup', status: 'failed', duration: '1:05', time: '2026-03-05 15:30' },
]

// ── Integrations ──────────────────────────────────────────────────────────────
export const INTEGRATIONS = [
  { name: 'Salesforce', desc: 'CRM & customer success', emoji: '☁️' },
  { name: 'Cursor', desc: 'AI agents for repositories', emoji: '⬡' },
  { name: 'HubSpot', desc: 'Marketing & sales platform', emoji: '🔶' },
  { name: 'Twilio', desc: 'Voice, SMS & WhatsApp', emoji: '🔵' },
  { name: 'Zendesk', desc: 'Customer support system', emoji: '🟩' },
  { name: 'Parallel', desc: 'Web API for AI apps', emoji: '▲' },
  { name: 'Amazon Connect', desc: 'AWS contact center', emoji: '🟧' },
  { name: 'WhatsApp', desc: 'Business messaging', emoji: '💬' },
  { name: 'Mavriq Native', desc: 'Built-in integration', emoji: '⬛' },
]

// ── Agent Prompts (global view) ───────────────────────────────────────────────
export const AGENT_PROMPTS = [
  { id: 'p1', agent: 'Akash-1', prompt: 'NEw prompt' },
  { id: 'p2', agent: 'test five', prompt: 'This is new prompt' },
  { id: 'p3', agent: 'Team Test', prompt: 'Hi this is team test prompt' },
  {
    id: 'p4',
    agent: 'Astrologer',
    prompt:
      'You are a friendly, natural, and helpful Astrologer assistant. You help clients dealing with Pooja, Rituals, Home issues with advising them astrology product by gently collecting information...',
  },
]
