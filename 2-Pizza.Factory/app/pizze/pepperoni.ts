import { Pizza } from "./pizza";

export class pepperoni implements Pizza{
        getName(): string {
    return "pepperoni Pizza";
  }

  prepare(): void {
    console.log("Preparing pepperoni Pizza");
  }

  bake(): void {
    console.log("Baking pepperoni Pizza");
  }

  cut(): void {
    console.log("Cutting pepperoni Pizza");
  }

  box(): void {
    console.log("Boxing pepperoni Pizza");
  }
}