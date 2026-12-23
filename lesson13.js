// // // // // // // const hotel = {
// // // // // // //     name: 'Resort Hotel',
// // // // // // //     stars: 5,
// // // // // // //     capacity: 100,
// // // // // // //   }


// // // // // // // const {name, ...rest} = hotel

// // // // // // // console.log(name);


// // // // // // // // const {name = "hotel", stars, capacity, location = "Spain"} = hotel

// // // // // // // // console.log(name, location);


// // // // // // let options = {
// // // // // //     size: {
// // // // // //       width: 100,
// // // // // //       height: 200
// // // // // //     },
// // // // // //     items: ["Cake", "Donut"],
// // // // // //     extra: true
// // // // // //   };


// // // // // // const {size:{width, height}, items:[item1, item2]}  = options

// // // // // // console.log(item2);


// // // // // const rgb = [200, 255, 100];

// // // // // // const [red, green, blue] = rgb

// // // // // const [red, ...rest] = rgb

// // // // // console.log(red, rest);

// // // // const car = {
// // // //   make: 'Nissan',
// // // //   model: 'GT-R R34 Skyline',
// // // //   year: 1999,
// // // //   features: ['power windows', 'rear camera', 'navigation'],
// // // //   safety: {
// // // //     airbags: true,
// // // //     antilock_brakes: true,
// // // //     stability_control: true
// // // //   }
// // // // }

// // // // const {make, model, year, features:[f1, f2, f3], safety:{airbags, antilock_brakes, stability_control}} = car

// // // // console.log(year);



// // // const person = {
// // //     name: 'Idiot',
// // //     surname: 'Retarted',
// // //     age: 25
// // //   };
 


// // // function personInfo ({name, surname, age}) {
// // //     return `Мене звати ${name} surname ${surname} і мій age ${age}`
// // // }

// // //   console.log(personInfo(person));

// // const items = [
// //     { name: 'Футболка', price: 250, quantity: 2 },
// //     { name: 'Джинси', price: 800, quantity: 1 },
// //     { name: 'Кросівки', price: 1200, quantity: 1 }
// //   ];

// //   function calculateTotalCost (items) {
// //     let total = 0
// //     for(const {price, quantity} of items) {
// //         total += price * quantity
// //     }

// //     return total
// //   }
 
// //   console.log(calculateTotalCost(items))

// const data = {
//     users: [
//       { name: 'Sponge Bob', age: 40 },
//       { name: 'Patrick', age: 42 },
//       { name: 'Sandy', age: 17 },
//       { name: 'Squidvard', age: 20 }
//     ]
//   };

// function getAdultUsers ({users}) {
//     const adultUsers = []
//     for(const user of users) {
//         const {age} = user
//         if(age >= 18) {
//             adultUsers.push(user)
//         } 
//     } 

//     return adultUsers
// }

 
//   console.log(getAdultUsers(data))

// Напишіть функцію, яка отримує об'єкт зі списком електронних адрес (поле "emails")
// та використовує деструктуризацію для повернення першої адреси в цьому списку.
const person = {
    name: 'John',
    emails: ['john@gmail.com', 'john@example.com', 'john123@yahoo.com']
  };
 
function getFirstEmail ({emails}) {
    const [e1, ...rest] = emails
    return e1
}

  console.log(getFirstEmail(person));

  