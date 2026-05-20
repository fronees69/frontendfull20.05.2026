console.log('-----Задание-1-----')
const el = document.querySelectorAll('.exe1 .text')
console.log(el)
el[0].style.color = 'red'

const el2 = document.querySelectorAll('.exe1 .text2')
console.log(el2)
el2[0].style.color = 'yellow'  

const el3 = document.querySelectorAll('.exe1 .text3')
console.log(el3)
el3[0].style.color = 'green'

console.log('-----Задание-2-----')
const red = document.querySelectorAll('.exe2 .red')
for (const i of red) {
    i.style.color = 'red'
}

const blue = document.querySelectorAll('.exe2 .blue')
for (const i of blue) {
    i.style.color = 'blue'
}

const yellow = document.querySelectorAll('.exe2 .yellow')
for (const i of yellow) {
    i.style.color = 'yellow'
}

console.log('-----Задание-3-----')
const cont = document.querySelectorAll('.exe3')
let i = 1
for (const item of cont) 
{ 
    i += 1
    if(i % 2 === 0)
    item.style.color = 'red' 
console.log('complete')   
}