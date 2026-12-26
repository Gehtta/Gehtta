/** Words people can use to describe someone after hearing them speak. */
export const RATING_WORDS = [
  'Respectful',
  'Sincere',
  'Funny',
  'Intentional',
  'Easy to talk to',
  'Kind',
]

// Example matches until real ones come from the backend. A woman only ever
// sees men here, and a man only ever sees women.
export const people = {
  woman: {
    they: 'he',
    They: 'He',
    them: 'him',
    their: 'his',
    calling: { name: 'Kwame', rating: 9, words: ['Funny', 'Intentional'] },
    suggested: { name: 'Tunde', rating: 8, words: ['Sincere'] },
    chosen: { name: 'Chidi', rating: 8, words: ['Kind'] },
  },
  man: {
    they: 'she',
    They: 'She',
    them: 'her',
    their: 'her',
    calling: { name: 'Zainab', rating: 9, words: ['Kind', 'Sincere'] },
    suggested: { name: 'Amara', rating: 8, words: ['Easy to talk to'] },
    chosen: { name: 'Ada', rating: 8, words: ['Funny'] },
  },
}
