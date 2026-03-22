//3. Write a constructor function Car(make,
//  model, year) that initializes those properties and then create an instance and print its make and year.

function Car(make, model, year) {
  this.make = make;
  this.model = model;
  this.year = year;

  this.getCarinfo = function () {
    return `${this.year} ${this.make} ${this.model}`;
  };
}

let obj = new Car("Toyota", "Camry", 2020);
console.log(obj.getCarinfo());

// Constructor function
function Car(make, model, year) {
  this.make = make;
  this.model = model;
  this.year = year;
}

// Add method to the prototype
Car.prototype.displayInfo = function () {
  console.log(`Car: ${this.year} ${this.make} ${this.model}`);
};

// Create an instance
let myCar = new Car("Toyota", "Camry", 2020);

// Call the method
myCar.displayInfo();
