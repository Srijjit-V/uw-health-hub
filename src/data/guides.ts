import { LINKS } from './links'

// Visuals. "portal" is a drawn, illustrative portal screen (not a copy of MyChart or Epic).
export type PortalSpec = {
  url: string
  nav: string[]
  active: number
  heading: string
  rows?: { a: string; b?: string; flag?: string; hl?: boolean }[]
  fields?: { label: string; value: string; hl?: boolean }[]
  button?: { label: string; hl?: boolean }
  note?: string
}
export type Visual =
  | { kind: 'portal'; spec: PortalSpec }
  | { kind: 'ask'; rows: [string, string][] }
  | { kind: 'say'; quote: string; chips: string[] }
  | { kind: 'show'; title: string; items: string[] }
  | { kind: 'send' }
  | { kind: 'next' }

export type Step = { label: string; title: string; body: string; ready?: string; visual: Visual }
export type Guide = { id: string; title: string; blurb: string; minutes: string; steps: Step[]; helpHref: string }

const NAV = ['Home', 'Messages', 'Visits', 'Test results', 'Records', 'Billing']

export const GUIDES: Guide[] = [
  {
    id: 'request-records',
    title: 'How to request your records through MyChart',
    blurb: 'Ask for a copy of your UW Medicine records, one short step at a time.',
    minutes: '5 steps · about 5 minutes',
    helpHref: LINKS.records,
    steps: [
      { label: 'Sign in', title: 'Sign in to MyChart',
        body: 'Go to UW Medicine’s MyChart page and sign in with your own account. This site never sees your login. You sign in on UW’s page, not here.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 0, heading: 'Sign in',
          fields: [{ label: 'Username', value: '', hl: true }, { label: 'Password', value: '••••••••' }], button: { label: 'Sign in' },
          note: 'Practice screen. Do not type anything here.' } } },
      { label: 'Records', title: 'Open the Records tab',
        body: 'Look for the menu with your health information. Choose “Records.” This is where visit summaries and record requests live.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 4, heading: 'Records',
          rows: [{ a: 'Visit summaries' }, { a: 'Request my records', hl: true }, { a: 'Share my record' }] } } },
      { label: 'Request', title: 'Start a records request',
        body: 'Choose “Request my records.” Pick what you want, like visit notes or vaccine records, and the dates you need.',
        ready: 'the kind of record you need and about when you were seen.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 4, heading: 'Request my records',
          fields: [{ label: 'What do you need?', value: 'Vaccine records', hl: true }, { label: 'Dates', value: 'Jan 2024 to today' }] } } },
      { label: 'Review', title: 'Check where it will go',
        body: 'Choose how to get your copy: in your portal or sent to you. Check your name and dates. A small mistake can slow things down.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 4, heading: 'Where should we send it?',
          fields: [{ label: 'Send to', value: 'My portal inbox', hl: true }, { label: 'Name on record', value: 'Your full name' }] } } },
      { label: 'Confirm', title: 'Submit and watch for a reply',
        body: 'Submit the request. Records offices can take a few days. If you do not hear back, use the link below to reach UW Medicine’s Medical Records page.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 4, heading: 'Request received',
          rows: [{ a: 'Vaccine records', b: 'In progress', hl: true }], button: { label: 'Back to Records' } } } },
    ],
  },
  {
    id: 'find-results',
    title: 'Find your test results in MyChart',
    blurb: 'Open a result, see what the letters mean, and know who to ask.',
    minutes: '5 steps · about 5 minutes',
    helpHref: LINKS.records,
    steps: [
      { label: 'Sign in', title: 'Sign in to MyChart',
        body: 'Sign in on UW’s own MyChart page. New results may show up before your care team has written to you. That is normal.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 0, heading: 'Sign in',
          fields: [{ label: 'Username', value: '', hl: true }, { label: 'Password', value: '••••••••' }], button: { label: 'Sign in' },
          note: 'Practice screen. Do not type anything here.' } } },
      { label: 'Results', title: 'Open Test results',
        body: 'Choose “Test results” in the menu. Your newest results are at the top.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 3, heading: 'Test results',
          rows: [{ a: 'Thyroid (TSH)', b: 'Nov 2', hl: true }, { a: 'Complete blood count', b: 'Nov 2' }] } } },
      { label: 'Open', title: 'Open one result',
        body: 'Click the result you want. You will see a number, a “reference range,” and sometimes a letter.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 3, heading: 'Thyroid (TSH)',
          rows: [{ a: 'Your result', b: '5.2', flag: 'H', hl: true }, { a: 'Reference range', b: '0.4 to 4.5' }] } } },
      { label: 'Read', title: 'Look up the words',
        body: 'An H means higher than the lab’s usual range. An L means lower. A flag alone does not mean something is wrong. Use our glossary to look up any word you do not know.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 3, heading: 'What the letters mean',
          rows: [{ a: 'H', b: 'Higher than the range', flag: 'H', hl: true }, { a: 'L', b: 'Lower than the range', flag: 'L' }],
          note: 'Explanations, not diagnoses.' } } },
      { label: 'Ask', title: 'Know who to ask',
        body: 'Not sure if a result can wait? The Nurse Advice Line is free and can help you decide. You can also message your care team in MyChart.',
        visual: { kind: 'portal', spec: { url: 'patient-portal.example (illustration)', nav: NAV, active: 1, heading: 'Messages',
          fields: [{ label: 'To', value: 'My care team', hl: true }, { label: 'Question', value: 'What does my result mean for me?' }], button: { label: 'Send' } } } },
    ],
  },
  {
    id: 'prove-vaccines',
    title: 'Prove your vaccines to UW',
    blurb: 'Find your records, check them, and send them to UW so you avoid a registration hold.',
    minutes: '5 steps · about 5 minutes',
    helpHref: LINKS.immunity,
    steps: [
      { label: 'Find', title: 'Find out who has your record',
        body: 'Your records stay with the place that made them. List every place you got care: UW clinics, your doctor back home, urgent care, and your last college.',
        visual: { kind: 'ask', rows: [['A UW Medicine or Husky Health visit', 'UW MyChart'], ['Your doctor back home', 'That office’s records desk'], ['Vaccines given in Washington', 'MyIR (state record)'], ['Shots from another country', 'The clinic that gave them']] } },
      { label: 'Ask', title: 'Ask that office for a copy',
        body: 'Call the office or use its patient portal and ask for your immunization record. Many offices ask you to sign a release form first. That is normal.',
        ready: 'your full name (and any past names), your date of birth, and about when you were seen.',
        visual: { kind: 'say', quote: '“Hi, I’m a former patient. I’d like a copy of my immunization record. Can you send it to me by email or through your patient portal?”', chips: ['By phone', 'Patient portal', 'Records request form'] } },
      { label: 'Check', title: 'Check that the record is complete',
        body: 'Before you send it, make sure UW can read and verify it. If something is missing or hard to read, ask the office for a clearer copy.',
        visual: { kind: 'show', title: 'Your record should show', items: ['Your full name and date of birth', 'The name of each vaccine', 'Every dose date, as month/day/year', 'The clinic’s name or a provider’s signature', 'English, or an English translation'] } },
      { label: 'Send', title: 'Send it to UW',
        body: 'Fill in UW’s General Immunity Form and send it with your records to the Immunity Verification Program. Shots from Husky Health or UW Medicine clinics are not sent automatically, so include those too.',
        visual: { kind: 'send' } },
      { label: 'Confirm', title: 'Watch for confirmation',
        body: 'The program usually processes records in 1 to 2 business days, and longer at busy times. Have a registration hold? Contact the program directly.',
        visual: { kind: 'next' } },
    ],
  },
]
export const getGuide = (id?: string) => GUIDES.find((g) => g.id === id)
