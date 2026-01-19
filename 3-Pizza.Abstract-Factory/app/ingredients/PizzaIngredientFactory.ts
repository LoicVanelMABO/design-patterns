import { Cheese } from "./Cheese";
import { Dough } from "./Dough";
import { Sauce } from "./Sauce";

export interface PizzaIngredientFactory{
    createDough():Dough;
    createSauce():Sauce;
    createCheese():Cheese;
}