import { Pizza } from "./pizza";

export class NyCheesePizza implements Pizza {
  getName(): string {
    return "Margherita Pizza";
  }
  prepare() {
    console.log("Preparing NY Style Cheese Pizza");
  }
  bake() {
    console.log("Baking NY Style Pizza");
  }
  cut() {
    console.log("Cutting NY Style Pizza");
  }
  box() {
    console.log("Boxing NY Style Pizza");
  }
}
