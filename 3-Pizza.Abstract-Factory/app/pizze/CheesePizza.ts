import { PizzaIngredientFactory } from "@/ingredients/PizzaIngredientFactory";
import { Pizza } from "./pizza";

export class CheesePizza extends Pizza {
    constructor(private ingrediantFactory: PizzaIngredientFactory){
        super();
    }

  prepare(): void {
    console.log(`Preparing ${this.name}`);

    this.dough = this.ingrediantFactory.createDough();
    this.sauce = this.ingrediantFactory.createSauce();
    this.cheese = this.ingrediantFactory.createCheese();
  }
}
