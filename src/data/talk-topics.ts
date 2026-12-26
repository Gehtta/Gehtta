// Three lists, so everyone gets something light, a story and something that
// says where they're heading. 14 x 14 x 14 is 2,744 different sets of three.
const everyday = [
  'My perfect Sunday',
  "The meal I'd cook for someone I like",
  'What always makes me laugh',
  'The song I play on a good day',
  'My favourite corner of the city',
  'What my mornings really look like',
  'The thing I can talk about for hours',
  'How I unwind after a long week',
  'The last thing that made my day',
  "A small thing I'm fussy about",
  'What my friends always call me for',
  "The show I've watched too many times",
  'The smell that takes me home',
  'My idea of a great night out',
]

const stories = [
  "The bravest thing I've done",
  'A time I laughed until I cried',
  "The best trip I've taken",
  "Something I'm proud of",
  'A lesson I learnt the funny way',
  'The best advice I ever got',
  "A day I'd happily live again",
  'The person who shaped me most',
  'Something I changed my mind about',
  'The kindest thing anyone did for me',
  'A risk that paid off',
  'The first job I ever had',
  'What I was like as a child',
  'A tradition my family never skips',
]

const heading = [
  "What I'm building right now",
  'What a good partner means to me',
  'How I know I can trust someone',
  'Something I want to try this year',
  "The life I'm working towards",
  'What love looks like on an ordinary day',
  "What I'd never give up for anyone",
  'A place I want to see with someone',
  'What makes me feel respected',
  'The kind of home I want',
  'What I bring to a relationship',
  'The question I wish people asked me',
  "What I'm finally ready for",
  'How I like to be cared for',
]

const lists = [everyday, stories, heading]
const TOTAL = lists.reduce((sets, list) => sets * list.length, 1)

export const newTopicSet = () => Math.floor(Math.random() * TOTAL)

/** The three topics for a set number. The same number always gives the same three. */
export function topicsFor(set: number): string[] {
  let rest = set
  return lists.map((list) => {
    const topic = list[rest % list.length]
    rest = Math.floor(rest / list.length)
    return topic
  })
}
