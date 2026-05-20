console.log("----------ex1----------")
let km = +prompt("ex1 Введите расстрояние")
const miles = km * 0.621371
console.log(km + " км в милях будет: " + miles + " - миль")

console.log("----------ex2----------")
let numbr = +prompt("ex2 Введите трехзначное число")
let numbr2 = ((numbr - (numbr % 10)) / 10) % 10
console.log("Значение: " + numbr2)


console.log("----------ex3----------")
let number = +prompt("ex3 Введите число")
if (number > 0)
{
    console.log("число положительное")
}
else
{
    console.log("число отрицательное")
}

console.log("----------ex4----------")
const age = +prompt("ex4 Введите возраст")
if (age > 120)
{
    console.log("неверный возраст")
} 
else
{
    console.log(age)
}

console.log("----------ex5----------")
let year = +prompt("ex5 Введите год")
if (year % 4 === 0) {
    console.log("год высокосный");
} else {
    console.log("год не высокосный");
}


console.log("----------ex6----------")
const month = prompt("ex6 Введите номер месяца")
switch(month)
{
    case "1":
        console.log("январь")
        break;
    case "2":
        console.log("февраль")
           break;
    case "3":
         console.log("март")
        break;
    case "4":
        console.log("апрель")
        break;
    case "5":
        console.log("май")
        break;
    case "6":
        console.log("июнь")
        break;
    case "7":
        console.log("июль")
        break;
    case "8":
        console.log("авугуст")
        break;
    case "9":
        console.log("сентябрь")
        break;
    case "10":
        console.log("октябрь")
        break;
    case "11":
            console.log("ноябрь")
            break;
    case "12":
        console.log("декабрь")
        break;
}

console.log("----------ex7----------")
let number1 = +prompt("ex7 Введите первое число")
let number2 = +prompt("ex7 Введите второе число")
let simb = prompt("+, -, *, /")
switch(simb)
{
    case "+":
        console.log(number1 + number2)
        break;
    case "-":
        console.log(number1 - number2)
        break;
    case "*":
        console.log(number1 * number2)
        break;
    case "/":
        console.log(number1 / number2)
        break;
}

console.log("----------ex8----------")

let count = +prompt("ex8 сколько раз нужно вывести #")
let result = ""
for(let i = 0; i < count; i++)
{
    result += "#"
}
console.log(result)
