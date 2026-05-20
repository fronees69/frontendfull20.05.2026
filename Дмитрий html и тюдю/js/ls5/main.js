
function moreless(num1, num2)
{ 
if(num1 < num2)
{
    console.log(num1)
}
else
{
    console.log(num2)
}
}

function multiplication()
{
    let i = 2
    num = +prompt('Введите число для умножения от 2 до 9')
    while(i !== 10)
    {
        res = num * i
        console.log(num + ' * ' +  i + ' = ' +res)
        i++
    }
}

function helloName()
{
    name = prompt('Введите своё имя: ')
    console.log('Привет! ' + name)
}

function modulo()
{
    a = prompt('Введите первое число')
    b = prompt('Введите второе число')
    let c = Math.floor(a / b)
    console.log(a - c * b)
}

function largerNum(number)
{
    const numbers = [number];

const max = numbers.reduce((acc, curr) => {
  return curr > acc ? curr : acc;
}, numbers[0]);
console.log(max);
}

// console.log('-----ex1-----')
// alert('Введите 2 числа')
// moreless(+prompt(первое), +prompt(второе))

// console.log('-----ex2-----')
// multiplication()

// console.log('-----ex3-----')
// helloName()

// console.log('-----ex4-----')
// modulo()

console.log('-----ex5-----')
largerNum(+prompt('Введите от 1 до 5 чисел'))