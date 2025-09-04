'use strict';

/*let weatherMap = new Map([
    ['London', 10],
    ['Moscow', 7],
    ['Paris', 14],
]);

weatherMap = new Map([...weatherMap].map(el => el.reverse()));
console.log(weatherMap);*/
//Домашнее задание № 1
let arr = [
    {id: 1, name: 'Вася'},
    {id: 2, name: 'Петя'},
    {id: 1, name: 'Вася'},
];

let res = [...new Set(arr.map(o => o.id))];

let uniqueId = res.map(id => arr.find(o => o.id === id))
console.log(uniqueId);