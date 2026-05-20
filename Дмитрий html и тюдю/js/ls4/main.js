console.log('----------ex-1----------')
let str = '52.5 триста десять тон'
console.log(parseInt(str))

console.log('----------ex-1.2----------')
console.log(parseFloat(str))

console.log('----------ex-1.3----------')
let a = '52.565484565'
console.log(a.(4))

console.log('----------ex-2----------')
let res = +prompt('Введите радиус круга')
let s = Math.PI * (res * res)
console.log('округление в большую сторону: ' + Math.ceil(s))
console.log('округление в меньшую сторону: ' + Math.floor(s))
console.log('округление к ближайшему: ' + Math.round(s))

console.log('----------ex-3----------')
console.log(M)
console.log(Math.random(29, 8))
console.log(Math.random(149, 12))

console.log('----------ex-4----------')
let min = +prompt('Введите первое число')
let max = +prompt('Введите второе число')

console.log(Math.random() * (max - min + 1) + min)
console.log(Math.random() * (max - min + 1) + min)
console.log(Math.random() * (max - min + 1) + min)
console.log(Math.random() * (max - min + 1) + min)
console.log(Math.random() * (max - min + 1) + min)