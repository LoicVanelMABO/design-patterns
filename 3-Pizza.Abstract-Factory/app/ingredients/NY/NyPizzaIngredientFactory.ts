import { Cheese } from "../Cheese";
import { Dough } from "../Dough";
import { PizzaIngredientFactory } from "../PizzaIngredientFactory";
import { Sauce } from "../Sauce";
import { MarinaraSauce } from "./MarinaraSauce";
import { ReggianoCheese } from "./ReggianoCheese";
import { ThinCrustDough } from "./ThinCrustDough";

export class NyPizzaIngredientFactory implements PizzaIngredientFactory{
    createDough(): Dough {
        return new ThinCrustDough();
    }
    createSauce(): Sauce {
        return new MarinaraSauce();
    }
    createCheese(): Cheese {
        return new ReggianoCheese();
    }
}