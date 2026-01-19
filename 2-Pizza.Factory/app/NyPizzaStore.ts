import { PizzaStore } from "./PizzaStore";
import { NyCheesePizza } from "./pizze/NyCheesePizza";
import { Pizza } from "./pizze/pizza";

export class NyPizzaStore extends PizzaStore{
    protected createPizza(type:string):Pizza{
        switch(type){
            case "cheese":
                return new NyCheesePizza();
            default:
                throw new Error("UnknowN NY pizza type");
        }
    }
}