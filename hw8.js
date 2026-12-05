const friends = ['Mango', 'Poly', 'Kiwi', 'Ajax'];
let string = '';

for (let i = 0; i < friends.length; i += 1) {
  string += friends[i]
  if (i < friends.length - 1) {
    string += ', '
  }
}
const str = friends.join(', ')

console.log(string)
console.log(str)

const cards = [
  'Карточка-1',
  'Карточка-2',
  'Карточка-3',
  'Карточка-4',
  'Карточка-5',
]

let idx = cards.indexOf('Карточка-3')
const cards3 = cards.splice(idx,1)
console.log(cards)

cards[4] = 'Карточка-6'
console.log(cards);

const cardsUpdate = cards.splice(3,1,'Карточка-1000-7')
console.log(cards);

