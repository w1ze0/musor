// // // // // // // const hotel = {
// // // // // // //     name: 'Resort Hotel',
// // // // // // //     stars: 5,
// // // // // // //     capacity: 100,
// // // // // // //     language: "落叉鬼狐シ"



// // // // // // //   };

// // // // // // // const keys = Object.keys(hotel)

// // // // // // // console.log(keys);

// // // // // // // const values = Object.values(hotel)

// // // // // // // console.log(values);

// // // // // // // const entries = Object.entries(hotel)

// // // // // // // console.log(entries);




// // // // // // // // for(let key in hotel) {
// // // // // // // //     console.log(hotel[key]);
    
// // // // // // // // }

// // // // //  const goods = {
// // // // //     apples: 6,
// // // // //     grapes: 3,
// // // // //     bread: 4,
// // // // //     cheese: 7,
// // // // //   };

// // // // //   const valuse = Object.values(goods)

// // // // // console.log(...valuse);

// // // // // const firstBatch = ['Arryn', 'Frey', 'Greyjoy'];
// // // // // const secondBatch = ['Tony Stark', 'Lannister', 'Tyrell'];


// // // // // const horses = [...firstBatch, ...secondBatch]

// // // // // console.log(horses);



// // // // // //   let sum = 0

// // // // // //   for(let item of valuse) {
// // // // // //     sum += item 
// // // // // //   }

// // // // // //   console.log(sum);
  

// // // // const a = { x: 1, y: 2 };
// // // // const b = { x: 0, z: 3 };

// // // // const c = Object.assign({}, a, b)

// // // // console.log(c);


// // // // const d = {...a, ...b}  

// // // // console.log(d);


// // // const a = 1000-7
// // // let b = a
// // // b = 10
// // // console.log(a);
// // // console.log(b);

// // // console.log(a === b);

// // // const hotel = {
// // //     name: 'Resort Hotel',
// // //     stars: 5,
// // //     capacity: 100,
// // //   };

// // // let hotel1 = structuredClone(hotel) // Незалежна копія об'єкта
// // // hotel1.stars = 4

// // // console.log(hotel);

// // // console.log(hotel1);


// // // /// У примитивних типах даних (number, streeng, booling...) копіюється значення

const user1 = {
    name: "Anna",
    address: {
    city: "Kyiv"
    }


};




const user2 = structuredClone(user1)

console.log(user2 )


// console.dir(document)


