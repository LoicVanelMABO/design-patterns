import { ChicagoPizzaIngredientFactory } from "./ingredients/Chicago/ChicagoPizzaIngredientFactory";
import { PizzaStore } from "./pizza.store";
import { CheesePizza } from "./pizze/CheesePizza";
import { Pizza } from "./pizze/pizza";

export class ChicagoPizzaStrore extends PizzaStore{
    protected createPizza(type: string): Pizza {
        const ingrediantFactory = new ChicagoPizzaIngredientFactory();
        switch(type){
            case "cheese":
                return new CheesePizza(ingrediantFactory);
            default:
                throw new Error("Unknow pizza type");
        }
    }
}