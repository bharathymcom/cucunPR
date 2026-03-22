// let employee= new Object();
//  employee.id=234567;
// employee.name='pranika';
// employee.salary = 200000;


// console.log(employee.id);
// console.log(employee.name);
// console.log(employee.salary);
//5. Use Object.assign() to merge two
//  objects obj1 = {a:1, b:2} and obj2 = {b:3, c:4} into obj3, then log obj3.

// let obj1 = {a:1, b:2};
// let obj2 = {b:3, c:4};
//  let obj3 =Object.assign({},obj1,obj2);
//  console.log(obj3);

//6. Create an object frozenObj = {x:10, y:20}, freeze it using Object.freeze(), then attempt to change x to 100 and display the result.
// let frozenObj = {x:10, y:20};
//  Object.freeze(frozenObj);
// frozenObj.x =100;
// console.log(frozenObj);

// person ={name:"Bob", age:30, city:"Chennai"};

// let keys = Object.keys(person);
// console.log(keys);

// let values=Object.values(person);
// console.log(values);

let a={name :'bharathy',age:33};
console.log(a);
a.age=34; //changing
console.log(a);
a.model=23;//adding
console.log(a);
delete a.age;
console.log(a);

for(let key in a){  //iterating Enhanced for  in loop
    console.log(a[key]);
}


