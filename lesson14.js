// // // // const numbers = [1, 2, 3, 4, 5, 1000-7, 52, 67, 42, 288, 1488]
// // // // // const result = []

// // // // // for (let index = 0; index < numbers.length; index++) {
// // // // //    if(numbers[index] > 3) {
// // // // //     result.push(numbers[index])
// // // // //    }
    
// // // // // }

// // // // // //for це імперативний код, описуємо крок за кроком як це робиться

// // // // // console.log(result);

// // // // // const result = numbers.filter(number => number > 3)
// // // // //декларативний код, описує результат, JavaScript сам верішує, переберає для філтряції масива для виконення умови
// // // // // const result = numbers.forEach(number => console.log(number))

// // // // //аналог цикклу forEach переберає, нічого не міняє просто перебирає 
// // // // //!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// // // // const result = numbers.map(number => number * 2)
// // // // // переберає, може смінювати, повертає

// // // // console.log(result);


// // const users = [
// //     { name: 'toose', isActive: true },
// //     { name: 'Deko', isActive: false },
// //     { name: 'Stary bog', isActive: "Stary bog zdes" },
// //   ];

// // // console.log([12, 5, 8, 130, 44, 1000-7, 1488, 42, 288, 52, 67].every(item => item > 0));
// // // //перевіряє чи ВСІ елементи підходять під умову
// // // console.log([-12, -5, -8, -130, -44, 1000-7, 1488, -42, -288, -52, -67].some(item => item > 0));
// // // // хоча б 1


// // const user = users.find(user => user.name === "Stary bog")
// // console.log(user);

// // // // const names = users.map((name, i) => name.name + i)

// // // // console.log(names);


// // const users = [
// //   { name: "Stary bog", age: 20 },
// //   { name: "Deko", age: 17 },
// //   { name: "Toose", age: 25 }
// // ];

// // const adult = users.filter(user => user.age >= 18)

// // console.log(adult);

// const students = [
//   { name: "Anna", score: 90, online: true },
//   { name: "Stary bog", score: 65, online: false },
//   { name: "Deko", score: 80, online: true },
//   { name: "Toose", score: 75, online: false },
//   { name: "kxhrvinho", score: 10000, online: true }
// ];

// const names = students.forEach(student => console.log(student.name))
// const scores = students.map(student => student.score)
// const names1 = students.map(student => student.name)
// const sdilyhkgf = students.filter(student => student.score > 70)
// const isOnline = students.filter(student => student.online)



// console.log(isOnline);
// console.log(sdilyhkgf);
// console.log(names1);
// console.log(scores);

const people = [
  { name: 'Stary bog', age: 32, occupation: 'programmer' },
  { name: 'Deko', age: 26, occupation: 'teacher' },
  { name: 'Toose', age: 42, occupation: 'engineer' },
  { name: 'kxhrvinho', age: 17, occupation: 'designer' }
];

const ryadok = people.map(person => `${person.name} - ${person.age} - ${person.occupation}. `).join("")
console.log(ryadok);

const programist = people.find(people => people.occupation === 'programmer')
console.log(programist);
