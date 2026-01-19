import { Cheese } from "../Cheese";
import { Dough } from "../Dough";
import { PizzaIngredientFactory } from "../PizzaIngredientFactory";
import { Sauce } from "../Sauce";
import { MozzarellaCheese } from "./MozzarellaCheese";
import { PlumTomatoSauce } from "./PlumTomatoSauce";
import { ThickCrustDough } from "./ThickCrustDough";

export class ChicagoPizzaIngredientFactory implements PizzaIngredientFactory{
    createDough(): Dough {
        return new ThickCrustDough();
    }
    createSauce(): Sauce {
        return new PlumTomatoSauce();
    }
    createCheese(): Cheese {
        return new MozzarellaCheese();
    }
    
}