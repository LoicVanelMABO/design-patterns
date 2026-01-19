import { FlyStrategy } from "./FlyStrategy";

export class Duck {
  private strategy!: FlyStrategy;

    constructor(strategy: FlyStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: FlyStrategy) {
    this.strategy = strategy;
  }

  quack() {
    console.log("Quack!");
  }

  swim() {
    console.log("Swimming!");
  }

  display() {
    console.log("I'm a duck!");
  }
  
  fly(){
    this.strategy.canFly();
  }
}
