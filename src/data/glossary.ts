export type Term = {
  term: string
  say: string // how to say it
  def: string // plain-English definition (short)
  more?: string // one extra sentence of context
  seen: 'Lab results' | 'Vaccine records' | 'Visit notes'
  related: string[]
}

// Definitions explain words. They do not diagnose or give medical advice.
// Titer, Reactive and Tdap use the exact wording from our low-fi wireframe (Screen 3).
export const TERMS: Term[] = [
  { term: 'Antibody', say: 'AN-tih-bod-ee', seen: 'Lab results', related: ['Titer', 'Immunity'],
    def: 'A protein your body makes to fight a certain germ.',
    more: 'Antibody tests, like a titer, can show whether you are already protected.' },
  { term: 'Booster', say: 'BOO-ster', seen: 'Vaccine records', related: ['Dose', 'Immunization'],
    def: 'An extra dose of a vaccine that helps protection last longer.' },
  { term: 'CBC', say: 'C-B-C', seen: 'Lab results', related: ['Hemoglobin', 'Reference range'],
    def: 'Complete blood count. A common blood test that counts the kinds of cells in your blood.',
    more: 'It is often part of a routine check-up.' },
  { term: 'Dose', say: 'dohss', seen: 'Vaccine records', related: ['Booster', 'MMR'],
    def: 'One shot of a vaccine. Some vaccines need more than one dose.' },
  { term: 'Flag (H or L)', say: 'flag', seen: 'Lab results', related: ['Reference range', 'TSH'],
    def: 'A letter next to a lab result. H means higher than the lab’s usual range. L means lower.',
    more: 'A flag alone does not mean something is wrong. Your care team looks at the whole picture.' },
  { term: 'Follow-up', say: 'FOL-oh-up', seen: 'Visit notes', related: ['Referral'],
    def: 'A later visit or test to check on something after your first appointment.',
    more: 'It is often routine, like “let’s recheck in a few weeks.”' },
  { term: 'Glucose', say: 'GLOO-kose', seen: 'Lab results', related: ['Reference range'],
    def: 'Sugar in your blood. It is your body’s main source of energy.' },
  { term: 'Hemoglobin', say: 'HEE-muh-gloh-bin', seen: 'Lab results', related: ['CBC'],
    def: 'The part of your red blood cells that carries oxygen around your body.' },
  { term: 'Hepatitis B', say: 'hep-uh-TY-tis B', seen: 'Vaccine records', related: ['Immunization', 'Dose'],
    def: 'A virus that can affect the liver. A vaccine series protects against it.' },
  { term: 'HPV', say: 'H-P-V', seen: 'Vaccine records', related: ['Immunization', 'Dose'],
    def: 'Human papillomavirus. A common virus. A vaccine protects against the types most linked to certain cancers.' },
  { term: 'Immunity', say: 'ih-MYOO-nih-tee', seen: 'Vaccine records', related: ['Antibody', 'Titer'],
    def: 'Your body’s protection against a disease.',
    more: 'You can get it from a vaccine or from having the illness before.' },
  { term: 'Immunization', say: 'im-yuh-nih-ZAY-shun', seen: 'Vaccine records', related: ['MMR', 'MenACWY'],
    def: 'Another word for getting a vaccine. Your immunization record lists each vaccine and the date.' },
  { term: 'Inconclusive', say: 'in-kun-KLOO-siv', seen: 'Lab results', related: ['Reactive', 'Non-reactive'],
    def: 'The test could not give a clear answer.',
    more: 'This often just means the test needs to be done again.' },
  { term: 'Lipid panel', say: 'LIP-id PAN-ul', seen: 'Lab results', related: ['Reference range'],
    def: 'A blood test that measures fats in your blood, including cholesterol.' },
  { term: 'MenACWY', say: 'men A-C-W-Y', seen: 'Vaccine records', related: ['MenB', 'Immunization'],
    def: 'A vaccine that protects against four types of bacteria that cause meningitis.',
    more: 'Meningitis is an infection around the brain and spinal cord. UW asks for this one.' },
  { term: 'MenB', say: 'men B', seen: 'Vaccine records', related: ['MenACWY'],
    def: 'A different meningitis vaccine that protects against type B.',
    more: 'It is not the same shot as MenACWY.' },
  { term: 'MMR', say: 'M-M-R', seen: 'Vaccine records', related: ['Titer', 'Dose'],
    def: 'One vaccine that protects against measles, mumps and rubella.',
    more: 'Most people get 2 doses as children.' },
  { term: 'Negative', say: 'NEG-uh-tiv', seen: 'Lab results', related: ['Positive', 'Non-reactive'],
    def: 'The test did not find what it looks for.',
    more: 'Whether that is good news depends on the test. Ask your care team.' },
  { term: 'Non-reactive', say: 'non-ree-AK-tiv', seen: 'Lab results', related: ['Reactive', 'Titer'],
    def: 'The test did not find what it looks for.',
    more: 'On a titer test, this can mean you do not have protection yet.' },
  { term: 'Positive', say: 'POZ-ih-tiv', seen: 'Lab results', related: ['Negative', 'Reactive'],
    def: 'The test found what it looks for.',
    more: 'On a titer test, positive is usually good news. On other tests it can mean something else, so ask your care team.' },
  { term: 'Reactive', say: 'ree-AK-tiv', seen: 'Lab results', related: ['Non-reactive', 'Antibody'],
    def: 'The test found what it looks for. This does not always mean you are sick.',
    more: 'On a titer test, reactive usually means you have antibodies. On other tests, ask your care team what it means.' },
  { term: 'Reference range', say: 'REF-er-ens rayndj', seen: 'Lab results', related: ['Flag (H or L)'],
    def: 'The range of results most healthy people get at that lab.',
    more: 'A result a little outside it is common and is not always a problem.' },
  { term: 'Referral', say: 'ruh-FUR-ul', seen: 'Visit notes', related: ['Follow-up'],
    def: 'A note from your care team that sends you to another doctor or service.' },
  { term: 'Tdap', say: 'T-dap', seen: 'Vaccine records', related: ['Booster', 'Immunization'],
    def: 'A shot that protects against tetanus, diphtheria, and whooping cough.',
    more: 'Adults often get a Tdap booster every 10 years.' },
  { term: 'Titer', say: 'TY-ter', seen: 'Lab results', related: ['Reactive', 'Antibody', 'MMR'],
    def: 'A blood test that shows if you have antibodies against something, like a vaccine.',
    more: 'A positive titer can count as proof of immunity instead of a vaccine record.' },
  { term: 'TSH', say: 'T-S-H', seen: 'Lab results', related: ['Flag (H or L)', 'Reference range'],
    def: 'Thyroid-stimulating hormone. This blood test shows how well your thyroid, a small gland in your neck, is working.' },
  { term: 'Varicella', say: 'var-ih-SEL-uh', seen: 'Vaccine records', related: ['Immunity', 'Dose'],
    def: 'The medical name for chickenpox.' },
]

export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
export const findTerm = (name: string) =>
  TERMS.find((t) => t.term.toLowerCase() === name.toLowerCase() || slug(t.term) === slug(name))
