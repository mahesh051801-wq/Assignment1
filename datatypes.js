//Primitive data types

//1-Numbers

let a = 10;
let b= 20.345
let c = 30/2;

console.log(c)

console.log (typeof a)

console.log (typeof b)


//2 - strings

let str1 = 'Hi Mahi, hw r u doing today?'

console.log(typeof str1)

// 3 - Boolean

let isjavaeasy = true;
let isskygreen = false;
console.log(typeof isjavaeasy)

console.log(isskygreen)


//4 - Undefined

let a1;
console.log(typeof a1)

//5 - Null

let q = null;  //initially value is null
console.log(typeof q)
q='kumar'  // later declared the value as string
console.log(q)


// Non-Primitive data

//1-objects - combination of different set of data types

let empdetails = {
    empname : 'VMK',
    empid : 1234,
    dept : 'IT',
    address: {
        city: 'Hyd',
        state:'Telangana',
        zipcode: 500055,
        country : 'INDIA' 
    }


}

console.log(empdetails.empname);
console.log(empdetails.address.city);
 console.log(empdetails)

//2 - arrays

let fruits = ['Banana','Apple','Papaya','Guava','Grapes'];
let prices = [30,245,60,80,100];

console.log(fruits[2] + ' ' +'price is rupees' + ' ' + prices[2])

let fruitsAndPrices = ['Apple',254,'Guava',80,'Papaya',60,'Banana',30]

console.log(fruitsAndPrices[2]+fruitsAndPrices[3])