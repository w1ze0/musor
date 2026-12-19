// const user = {
//     name:"Zakaria",
//     age:14,
//     skills:["play game"],
//     isOnline: true,
//     profesiom:"Don't have",



//     sayHello(){
//         return `Hello my name is ${this.name}`
//     }
// }

// user.age = 99
// user.email = "oisdjhgfhzsoaiu903@gmail.com"

// delete user.isOnline
// console.log(user);
// console.log(user.age);

// console.log(user.sayHello());


// const dog = {
//     name:"Leo",
//     age:1.8,
//     city:"Roma"
// }

// console.log(dog);
// console.log(dog["name"]);


// const car = {
//     brand:"Nissan",
//     model:"r34 skyline",


//     showInfo(){
//         console.log(this.brand, this.model,);
        
//     }
// }

// car.showInfo()


// const gameCharacter = {
//     name:"Mario",
//     level:1,
//     hp:100,
//     height:168,
//     monate:0,

//     levelUp(){
//         this.level += 1
//     },
    

//     damage(point) {
//         this.hp -= point
//     },

//     cashe(cash) {
//         this.monate += cash
//     }
// }
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.levelUp()
// gameCharacter.damage(5)
// gameCharacter.damage(5)
// gameCharacter.damage(5)
// gameCharacter.damage(5)
// gameCharacter.damage(5)
// gameCharacter.cashe(3)
// gameCharacter.cashe(3)
// gameCharacter.cashe(3)
// gameCharacter.cashe(3)
// gameCharacter.cashe(3)
// gameCharacter.cashe(3)

// console.log(gameCharacter);



const cart = {
  items: [
    { name: "🍎", price: 50 },
    { name: "🍇", price: 70 },
    { name: "🍋", price: 60 }
  ],


  showItems() {
    console.log(this.items);
    
  },

  newItem(product) {
    this.items.push(product)
  },

  countTotalPrice() {
    let total = 0

    for(let item of this.items) {
        total += item.price
    }
    return total
  },

  clearCart() {
    this.items = []
  }
}

cart.newItem({
  name: "💀",
  price: 1000-7
});

cart.clearCart()

console.log(cart);
