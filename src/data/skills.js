/**
 * Lo stack classico, un livello di confidenza per gruppo, con i nomi in
 * ordine di importanza. `level` decide l'aspetto (vedi ToolList).
 */
export const STACK_TIERS = [
  {
    level: 'daily',
    title: 'Uso ogni giorno',
    items: ['React', 'JavaScript', 'Tailwind', 'Figma', 'HTML & CSS', 'Git & GitHub'],
  },
  {
    level: 'confident',
    title: 'Con sicurezza',
    items: ['TypeScript', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Docker'],
  },
  {
    level: 'learning',
    title: 'Sto imparando',
    items: ['GraphQL', 'AWS', 'Python', 'Rust', 'Go'],
  },
]

/** Gli strumenti AI: una colonna a parte, non un livello dello stack. */
export const AI_TOOLS = {
  title: 'Strumenti AI',
  items: ['Claude', 'ChatGPT', 'Lovable', 'Gemini'],
}
