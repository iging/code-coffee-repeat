class Coffee {
  constructor() {
    this.isEmpty = false;
  }

  refill() {
    this.isEmpty = false;
    console.log("Refilled the Coffee!");
  }

  drink() {
    this.isEmpty = true;
    console.log("Drank the Coffee!");
  }
}
const coffee = new Coffee();
do {
  if (coffee.isEmpty) {
    coffee.refill();
  } else {
    coffee.drink();
  }
} while (true);
