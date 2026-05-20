const car =                                                                                                                         
{
   brand: 'Porshe',
   model: '911 Carrera S',
   age: 2018,
   avarageSpeed: 154,
   showInfo: function()
   {
    console.log('Марка: ' + this.brand + ' Модель: ' + this.model + ' год выпуска: ' + this.age + ' Средняя скорость: ' + this.avarageSpeed + 'км/ч')
   },
   travel: function()
   {
    s = +prompt('Введите растояние в км')
    res = s / this.avarageSpeed
    console.log('за ' + res + ' часов')
   },
   travelRest: function()
   {
    let s = +prompt('Введите растояние в км функция с учетом перерыва')
    let res = s / this.avarageSpeed
    let hours = Math.floor(res/2)
    if(res % 2 === 0 && res > 0)
    {
        hours = res
    }
    console.log('Время в пути с перерывом: ' + (hours + res))
   }
}                   

car.showInfo()
car.travel()
car.travelRest()