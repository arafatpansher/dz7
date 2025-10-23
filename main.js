// Абстрактный класс (основа)
class Cars {
  constructor(model, color, wheels, fuel) {
    if (new.target === Cars) {
      throw new Error(
        "Нельзя создать объект абстрактного класса Cars напрямую!"
      );
    }

    this.model = model;
    this.color = color;
    this.wheels = wheels;
    this.#fuel = fuel;
  }

  #fuel;

  get fuelLevel() {
    return this.#fuel;
  }

  set fuelLevel(value) {
    if (value < 0) value = 0;
    this.#fuel = value;
  }

  start() {
    if (this.#fuel > 0) {
      console.log(`${this.model}: Машина заведена 🚗`);
      this.#fuel -= 10;
    } else {
      console.log(`${this.model}: Нет топлива ❌`);
    }
  }
}

class ElectricCar extends Cars {
  constructor(model, color, wheels, battery) {
    super(model, color, wheels, 0);
    this.battery = battery;
  }

  start() {
    if (this.battery > 0) {
      console.log(`${this.model}: Электрокар включён ⚡`);
      this.battery -= 5;
    } else {
      console.log(`${this.model}: Заряд батареи пуст 🔋`);
    }
  }
}

class SportsCar extends Cars {
  constructor(model, color, wheels, fuel, maxSpeed) {
    super(model, color, wheels, fuel);
    this.maxSpeed = maxSpeed;
  }

  start() {
    super.start();
    console.log(`${this.model}: Двигатель рычит! 🏎️`);
  }
}

class Truck extends Cars {
  constructor(model, color, wheels, fuel, loadCapacity) {
    super(model, color, wheels, fuel);
    this.loadCapacity = loadCapacity;
  }

  start() {
    super.start();
    console.log(
      `${this.model}: Грузовик готов к перевозке ${this.loadCapacity} кг 🚚`
    );
  }
}

const tesla = new ElectricCar("Tesla Model 3", "white", 4, 100);
const ferrari = new SportsCar("Ferrari F8", "red", 4, 50, 340);
const volvo = new Truck("Volvo FH", "blue", 6, 80, 20000);

tesla.start();
ferrari.start();
volvo.start();

console.log(tesla.battery);
console.log(ferrari.fuelLevel);