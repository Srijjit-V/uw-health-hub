import { LINKS } from './links'

export type StudentType = 'transfer' | 'international'
export type Item = {
  id: string
  title: string
  tag: string
  optional?: boolean
  counts: string // "what counts"
  contact: string // "who to contact"
  link?: { href: string; label: string }
  guide?: boolean // links back to the records guide
}

// First three items keep the exact wording from our low-fi wireframe (Screen 5).
// The contact for "Proof of insurance" was changed from "UW Student Health" to Husky Health Center (UW's current name).
// TODO verify: "Health history form". It is in our wireframe, but we have not found an official UW page for it, so there is no link.
const FORM: Item = { id: 'form', title: 'UW General Immunity Form', tag: 'Required',
  counts: 'Fill it in and send it with your vaccine records so UW can check them.',
  contact: 'UW Immunity Verification Program (IVP). They usually process records in 1 to 2 business days.',
  link: { href: LINKS.immunity, label: 'UW immunization requirements' } }

export const CHECKLISTS: Record<StudentType, Item[]> = {
  transfer: [
    { id: 'imm', title: 'Immunization records', tag: 'Required',
      counts: 'A record that lists each vaccine you got and the date. A printout from your clinic or school works.',
      contact: 'Previous school or clinic. Got your shots in Washington? Print your record from MyIR.',
      link: { href: LINKS.myir, label: 'Washington MyIR' }, guide: true },
    { id: 'ins', title: 'Proof of insurance', tag: 'Required',
      counts: 'Your insurance card, or the name of your plan and your member number.',
      contact: 'Husky Health Center',
      link: { href: LINKS.husky, label: 'Husky Health Center' } },
    { id: 'hist', title: 'Health history form', tag: 'Optional', optional: true,
      counts: 'A short form about your past health, so a new care team knows where to start.',
      contact: 'UW Medicine Medical Records' },
    { id: 'mmr', title: 'MMR vaccine (measles, mumps, rubella)', tag: 'Required',
      counts: '2 doses, given after your 1st birthday and at least 28 days apart. A positive blood test (titer) also counts.',
      contact: 'Your previous doctor or clinic.' },
    { id: 'men', title: 'Meningococcal ACWY (meningitis)', tag: 'If you are 21 or younger',
      counts: '1 dose on or after your 16th birthday. The MenB shot does not count.',
      contact: 'The doctor who gave your high school shots.' },
    FORM,
    { id: 'past', title: 'Past test results and visit notes', tag: 'Optional', optional: true,
      counts: 'Helpful if you will see a new doctor at UW. UW does not require them.',
      contact: 'Each office you visited before, like urgent care or your old campus clinic.', guide: true },
  ],
  international: [
    { id: 'imm', title: 'Immunization records', tag: 'Required',
      counts: 'The record from your home country. Write every date as month/day/year so UW can read it.',
      contact: 'The clinic or hospital in your home country that gave you the shots.', guide: true },
    { id: 'ins', title: 'Proof of insurance', tag: 'Required',
      counts: 'Your insurance card, or the name of your plan and your member number.',
      contact: 'Husky Health Center',
      link: { href: LINKS.insurance, label: 'Student health insurance' } },
    { id: 'hist', title: 'Health history form', tag: 'Optional', optional: true,
      counts: 'A short form about your past health, so a new care team knows where to start.',
      contact: 'UW Medicine Medical Records' },
    { id: 'mmr', title: 'MMR vaccine (measles, mumps, rubella)', tag: 'Required',
      counts: '2 doses, given after your 1st birthday and at least 28 days apart.',
      contact: 'The clinic in your home country that gave you the shots.' },
    { id: 'men', title: 'Meningococcal ACWY (meningitis)', tag: 'If you are 21 or younger',
      counts: '1 dose on or after your 16th birthday. The MenB shot does not count.',
      contact: 'Your home clinic, or Husky Health Center if you need the shot in Seattle.',
      link: { href: LINKS.husky, label: 'Husky Health Center' } },
    { id: 'translate', title: 'English translation of your records', tag: 'If not in English',
      counts: 'UW has to be able to read every vaccine name and date on your record.',
      contact: 'A certified translator. UW Medicine Interpreter Services can help with documents.',
      link: { href: LINKS.interpreters, label: 'Interpreter Services' } },
    { id: 'titer', title: 'No record? Ask about a titer', tag: 'Option', optional: true,
      counts: 'A positive titer (a blood test) shows you are protected, so you may not need the shots again.',
      contact: 'Husky Health Center on the Seattle campus.',
      link: { href: LINKS.husky, label: 'Husky Health Center' } },
    FORM,
  ],
}
