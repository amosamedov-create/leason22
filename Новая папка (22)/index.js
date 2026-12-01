// let array  = [1,2,3,44,53,65,77, {} , [] , true]


// let user = {
//     name:"Amir",
//     age:"33"
// }

// console.log(user.name);

// let phones = [
//     {
//         brand:"Samsung",
//         model:"S26",
//         price : 65000
//     },

// ]



// for (let i = 0; index < array.length; i++) {
//    phones[i].ozu = "512GB"
//    phones[i].price <= 3000
//    console.log(phones[1]);
// }




// let cars = [
//     {
//     brand:"BMW",
//     model:"M5",
//     year:2020,
//     color:"Black"
//     },
//     {
//     brand:"MERCEDES",
//     model:"E63",
//     year:2016,
//     color:"WHITE"
//     },
//     {
//     brand:"SKILYNE",
//     model:"NISSAN",
//     year:2011,
//     color:"PINK"
//     }
// ]
// for(let i = 0; i <cars.length; i++){
//     cars[i].year = 2011
//     cars[i].number = "O006OO06"
// }
//     console.log(cars);



let cars = [
    {
    brand:"BMW",
    model:"M5",
    year:2020,
    color:"Black"
    },
    {
    brand:"MERCEDES",
    model:"E63",
    year:2016,
    color:"WHITE"
    },
    {
    brand:"SKILYNE",
    model:"NISSAN",
    year:2011,
    color:"PINK"
    }
]
for(let i = 0; i <cars.length; i++){
    cars[i].price = cars[i].year / 2;
}

console.log(cars);
