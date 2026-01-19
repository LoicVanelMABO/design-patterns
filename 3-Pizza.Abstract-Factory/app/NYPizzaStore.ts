import { NyPizzaIngredientFactory } from "./ingredients/NY/NyPizzaIngredientFactory";
import { PizzaStore } from "./pizza.store";
import { CheesePizza } from "./pizze/CheesePizza";
import { Pizza } from "./pizze/pizza";

export class NYPizzaStore extends PizzaStore{
    protected createPizza(type: string): Pizza {
        const ingrediantFactory = new NyPizzaIngredientFactory();
        
        switch(type){
            case "cheese":
                return new CheesePizza(ingrediantFactory);
            default:
                throw new Error("Unknown pizza type");
        }
    }
    
}