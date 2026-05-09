
//  1. OBJECT EXAMPLE


const student = {
  name: 'Ali',
  age: 12,
  greet: function () {
    return `My age is ${this.age}`;
  }
};

console.log(student.greet());



//  2. PROTOTYPE EXAMPLE


const employee = {
  calcTax: function () {
    return "The tax rate is 10%";
  }
};

const abc = {
  salary: 20000
};

// Linking prototype
abc.__proto__ = employee;

console.log(abc.calcTax()); // inherited method



// 3. CLASS EXAMPLE


class ToyotaCar {
  constructor(brand, mileage) {
    this.brand = brand;
    this.mileage = mileage;
  }

  start() {
    console.log('Car started');
  }

  stop() {
    console.log('Car stopped');
  }
}

const fortuner = new ToyotaCar("Fortuner", 13);
fortuner.start();



// 4. INHERITANCE


class Animal {
  eat() {
    return "Eating...";
  }
}

class Dog extends Animal {
  bark() {
    return "Barking...";
  }
}

const d1 = new Dog();
console.log(d1.eat());
console.log(d1.bark());



// 5. POLYMORPHISM (OVERRIDING)


class Animal2 {
  speak() {
    console.log("Animal sound");
  }
}

class Dog2 extends Animal2 {
  speak() {
    console.log("Bark");
  }
}

class Cat2 extends Animal2 {
  speak() {
    console.log("Meow");
  }
}

const a1 = new Dog2();
const a2 = new Cat2();

a1.speak();
a2.speak();



// 6. ABSTRACTION (MANUAL)


class Animal3 {
  constructor() {
    if (this.constructor === Animal3) {
      throw new Error("Cannot create abstract class");
    }
  }

  speak() {
    throw new Error("Method must be implemented");
  }
}

class Dog3 extends Animal3 {
  speak() {
    console.log("Bark");
  }
}



// 7. ENCAPSULATION


class BankAccount {
  #balance = 0; // private field

  deposit(amount) {
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount();
acc.deposit(100);

console.log(acc.getBalance()); // 100
// console.log(acc.#balance); ❌ Error (private)