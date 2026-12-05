// Напиши скрипт підрахунку вартості відправки SMS-розсилки. Створи функці
// ю calculateSmsCost(text, pricePerSymbol), яка приймає рядок повідомлення t
// ext та ціну за один символ pricePerSymbol.
// Оператор бере гроші тільки за символи без урахування пробілів (про
// біли безкоштовні). Функція повинна повертати загальну вартість відправки повідомлення
function calculateSmsCost (text, pricePerSymbol) {
    return text.split(" ").join("").length * pricePerSymbol
}


console.log(calculateSmsCost('Привіт як справи', 2)); // 28 (14 символів без пробілів * 2) console.log(calculateSmsCost('Знижка 50 відсотків', 5));