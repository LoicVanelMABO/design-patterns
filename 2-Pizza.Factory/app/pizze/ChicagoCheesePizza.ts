import { Pizza } from "./pizza";

export class ChicagoCheesePizza implements Pizza {
  getName(): string {
    return "Chicago cheese Pizza";
  }
  prepare() {
    console.log("Preparing Chicago Style Cheese Pizza");
  }
  bake() {
    console.log("Baking Chicago Style Pizza");
  }
  cut() {
    console.log("Cutting Chicago Style Pizza");
  }
  box() {
    console.log("Boxing Chicago Style Pizza");
  }
}