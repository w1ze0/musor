// // // const user = {
// // //     name:"Stary",
// // //     surname:"Bog",
// // //     age:1000-7,
// // //     skills:["play dota 2", "stream", "html"],

// // // }

// // // user.skills.push("css")
// // // delete user.age
// // // console.log(user);

// // const product = {
// //     name:"telefon",
// //     price:800,
// //     discount:10,
// //     inStock:true,

// //     getDiscountPrice () {
// //         return this.price - (this.price * this.discount) / 100
// //     },

// //     checkAvaleble () {
// //         return this.inStock ? "in stock" : "out of stock"
// //     },

// //     changePrice (newPrice) {
// //         this.price = newPrice
// //     }
// // }

// // product.changePrice(900)
// // console.log(product)

// // const keys = Object.keys(product)

// // for(const key in product) {
// //     console.log(product[key]);

// // }

// // console.log(keys);

// // const userInfo = {
// //   name: "Max",
// //   age: 22,
// // };

// // const userJob = {
// //   profession: "Frontend Developer",
// //   company: "Google",
// // };

// // const fullUser = {
// //     ...userInfo,
// //     ...userJob
// // }

// // console.log(fullUser);

// const employee = {
//   name: "Olena",
//   age: 28,
//   position: "Manager",
//   salary: 35000,
// };

// const {name, age, position, salary} = employee

// console.log(name);
// console.log(age);

// console.log(position);

// console.log(salary);

const user = {
  id: 1,
  name: "Staryi Bog",
  age: 1000 - 7,
  email: "alex@gmail.com",

  address: {
    city: "Kyiv",
    country: "Ukraine",
  },

  skills: ["good play dota2", "stream", "Harizma"],

  settings: {
    theme: "dark",
    notifications: true,
  },
};

const { name, email, age } = user;

console.log(user.address.city);

for (let skill of user.skills) {
  console.log(skill);
}

for (let key in user) {
  console.log(user[key]);
}

const updatedUser = {
  ...user,
  age: 1000 + 7,
  address: { ...user.address, city: "Ivano- Frankivsk" },
  settings:{...user.settings, theme:"very dark"},
  skills:{...user.skills, "scream"}
};

const xskdlj = { ...user };

console.log(name);
console.log(email);
console.log(age);

console.log(xskdlj);
