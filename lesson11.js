// // // // // // // // // function sayHollo () {
// // // // // // // // //     return "hello"
// // // // // // // // // }



// // // // // // // // // const sayHello = () => "hello"
// // // // // // // // // console.log(sayHello())

// // // // // // // // // const sum = (a, b) => a + b

// // // // // // // // // console.log(sum(1000, -7));


// // // // // // // // const sum = (a) => a**2

// // // // // // // // console.log(sum(3))


// // // // // // // const checkAge = age => {
// // // // // // //     if(age >= 18) {
// // // // // // //         return "Доступ дозволино"
// // // // // // //     } else {
// // // // // // //         return "Не дозволено"
// // // // // // //     }
// // // // // // // } 

// // // // // // // console.log(checkAge(14));

// // // // // // const calculate = (a, b, cb) => {
// // // // // //     return cb(a, b)
// // // // // // }

// // // // // // const resualt = calculate(10, 5, (a, b) => a + b) 
// // // // // // console.log(resualt);

// // // // // c * 9 / 5 +32

// // // // const toFarengait = (c) =>  c * 9 / 5 + 32

// // // // console.log(toFarengait(20));


// // // const isPositive = (num) => num > 0? true: false

// // // console.log(isPositive(1000-7));


// // const process = (text, callback) => {
// //     return callback(text)
// // }

// // const toUpperCase = (text) => text.toUpperCase()
// // const exclamation = (text) => text + "!"
// // const js = (text) => "JavaScript" + text

// // console.log(process("kxhrvinho", exclamation));

// const process = (cb1, cb2, num) => {
//     const firstResault = cb1(num)
//     const secondResault = cb2(firstResault)
//     return secondResault
// }

// const sum = num => num *3
// const add = num => num +2

// console.log(process(sum, add, 3));


const getGrade = (score, cb) => cb(score)

const checkGrade = score => {
    if(score >= 0 && score < 50) {
        return "Працюй салага"
    } else if(score >= 50 && score < 70) {
        return "Не погано"
    } else if(score >= 70 && score < 90) {
        return "Добре"
    } else if(score >= 90 && score <= 100) {
        return "Відміно"
    } else {
        return "Не коректна оцінка"
    }
}

console.log(getGrade(1000-7, checkGrade));
