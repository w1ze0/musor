// const message = 'Welcome to Bahamas!'

// // split перетворити рядок на масив 43rez ykis' rozdil'nik


// const messArr = message.split("")
// console.log(messArr)

// const clients = ["Pashalo4ka", "I'm", "ghoul", "!"]
// //join() обєднує масив у рядок
// const clientsTransform = clients.join(" 1000-7 ")
// //includ clientsTransform.includes("1000-7"))
// //if index of no esiste =(-1)
// console.log(clientsTransform.indexOf("1000-7"))

// const ghoul = ["1000-7", "I", "am", "Ghoul", "!"]

// let redFruits = ['apple', 'strawberry', 'cherry', 'cranberries', "1000-7", "I'm"]
// const apple = redFruits.indexOf('apple')
// // umova ? if true : if false
// console.log(redFruits.includes("apple") && redFruits.includes("cherry")? "isnue": "slava bogu  ne isnue")
// //push ddodaie v kinec
// const ghul = redFruits.push("Ghoul")
// console.log(redFruits)
// // pop vidalaye
// // console.log(redFruits.pop());
// //shift vidalyae pershi element
// //unshift udivitelno no robit' na oborot
// //slice virizae po4ku (begin, end)Копіює елементи від begin, до, але не ключа, end.
// console.log(redFruits.slice(4,1000-7));

// console.log(redFruits.concat(ghoul));

// const title = 'Top 10 benefits of React framework'
// const lower = title.toLowerCase()
// const rozbiti = lower.split(" ")
// const droga = rozbiti.includes("1000-7")
// console.log(droga)

// const scorce = [1, 2, 3, 4, 5]

// const updArr = scorce.splice(0,0,1000-7)
// console.log(scorce);


// const colors = ['red', 'green', 'blue'];

// colors.splice(1,0,"purple")
// colors.splice(3,1)
// console.log(colors);

// Створити масив гравців. додати до кожного гравця -N, де n - це порядковий номер.
// Наприклад, “Poly” => “Poly-1”

// let players = ["ghuol", "agashfga", "poly"]
// let saaw = []
// for(let i = 0; i < players.length; i += 1) {
//     saaw.push(`${players[i]} - ${i + 1}`)
// } 
// console.log(saaw);

// Створіть масив styles з елементами 'Джаз' i 'Блюз'. Додайте 'Рок-н-ролл' в кінець масиву. Замініть значення в середині масиву на 'Класика'. Видаліть перший елемент масиву і покажіть його. Додайте 'Реп' і 'Реггі' на початок масиву. Виведіть масив в консоль.

// const styles = ["jaz", "bluze"]
// styles.push("rok")
// styles.splice(1,1,"clasic")
// styles.splice(0,0,"rap", "rag")
// console.log(styles);

// const message = 'Welcome to Ukraine'


// console.log(message.split(""));


// const array1 = [5, 10, 15, 20]
// const array2 = [10, 20, 30]
// const arr3 = array1.concat(array2)
// let sum = 0

// for(let sjg of arr3) {
//     sum += sjg
// }

// console.log(sum)

// Напиши скрипт який замінює регістр кожного символа в рядку на протилежний. Наприклад, якщо рядок «JavaScript», то на виході повинно бути «jAVAsCRIPT».

const js = "JavaScript"

let resault = ""
for(let control of js ) {
    if(control === control.toUpperCase()) {
        resault += control.toLowerCase()
    } else {
        resault += control.toUpperCase()
    }

}
console.log(resault)
