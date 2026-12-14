import { LINKS } from './links'

export type Category = 'Care and advice' | 'Records' | 'Language help' | 'Insurance and cost' | 'Mental health'
export const CATEGORIES: Category[] = ['Care and advice', 'Records', 'Language help', 'Insurance and cost', 'Mental health']

export type Resource = {
  id: string
  title: string
  org: string
  summary: string // one line, shown in full (never cut off)
  icon: 'phone' | 'globe' | 'file' | 'shield' | 'clinic' | 'idcard' | 'heart' | 'umbrella'
  cat: Category
  free?: boolean
  href: string
}

// Screen 4 cards first (nurse line, interpreters, Medical Records page), then the rest.
export const RESOURCES: Resource[] = [
  { id: 'nurse', title: 'Nurse Advice Line', org: 'Husky Health & Well-Being', icon: 'phone', cat: 'Care and advice', free: true,
    summary: 'Free advice from a nurse about symptoms, test results, and whether you need to be seen.', href: LINKS.nurse },
  { id: 'interpreters', title: 'Interpreter Services', org: 'UW Medicine', icon: 'globe', cat: 'Language help', free: true,
    summary: 'Help in your language when you talk with a doctor or nurse. In person, by phone or by video. They can also help with documents.', href: LINKS.interpreters },
  { id: 'records', title: 'Medical Records Page', org: 'UW Medicine', icon: 'file', cat: 'Records',
    summary: 'UW Medicine’s official page to request your records.', href: LINKS.records },
  { id: 'ivp', title: 'Immunization requirements', org: 'UW Immunity Verification Program', icon: 'shield', cat: 'Records',
    summary: 'See which vaccines UW asks for, how to send your records, and who to contact about a registration hold.', href: LINKS.immunity },
  { id: 'husky', title: 'Husky Health Center', org: 'Husky Health & Well-Being', icon: 'clinic', cat: 'Care and advice',
    summary: 'Care on campus for students, including vaccines and lab tests.', href: LINKS.husky },
  { id: 'myir', title: 'Washington MyIR', org: 'Washington State Department of Health', icon: 'idcard', cat: 'Records',
    summary: 'View and print your official Washington vaccine record online. Useful if you got your shots in this state.', href: LINKS.myir },
  { id: 'insurance', title: 'Student health insurance', org: 'Husky Health & Well-Being', icon: 'umbrella', cat: 'Insurance and cost',
    summary: 'Learn about health insurance options for UW students and how to find out what costs to expect.', href: LINKS.insurance },
  { id: 'counseling', title: 'Counseling Center', org: 'Husky Health & Well-Being', icon: 'heart', cat: 'Mental health',
    summary: 'Support for stress, worry and other mental health needs. Start here to learn about options for students.', href: LINKS.counseling },
]
