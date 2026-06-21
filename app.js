
// const covertedArray = 

const foods = [];
console.log(foods)

foods.push('pizza', 'cheeseburger')
console.log(foods)

// foods.shift()
// console.log(foods)

foods.unshift('taco')
console.log(foods)

let favFood =foods[1] ;
console.log('Exercise 4 result:', favFood);



foods.splice(2,0,"tofu")
console.log('Exercise 5 result:', foods);

foods.splice(1,1,'cupcake','sushi')
console.log('Exercise 6 result:', foods);

let yummy = foods.slice(1, 3)
console.log('Exercise 7 result:', yummy);

let soyIdx = foods.indexOf('tofu')
console.log('Exercise 8 result:', soyIdx);

let allFoods = foods.join('->')
console.log('Exercise 9 result:', allFoods);

let hasSoup = foods.includes('soup')
console.log('Exercise 10 result:', hasSoup);


const nums = [100, 5, 23, 15, 21, 72, 9, 45, 66, 7, 81, 90];

let odds = []

for(let num of nums){
    if(num%2==1){
        odds.push(num)
    }
}
console.log('Exercise 11 result:', odds);

let fizz = []

for(let num of nums){
    if(num%3==0){
        fizz.push(num)
    }
}
let buzz = []

for(let num of nums){
    if(num%5==0){
        buzz.push(num)
    }
}
let fizzbuzz = []

for(let num of nums){
    if(num%3==0 && num%5==0){
        fizzbuzz.push(num)
    }
}
console.log('Exercise 12 Results:');
console.log('  fizz:', fizz);
console.log('  buzz:', buzz);
console.log('  fizzbuzz:', fizzbuzz);
