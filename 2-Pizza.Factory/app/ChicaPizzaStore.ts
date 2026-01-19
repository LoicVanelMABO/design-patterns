import { PizzaStore } from "./PizzaStore";
import { ChicagoCheesePizza } from "./pizze/ChicagoCheesePizza";
import { Pizza } from "./pizze/pizza";

export class ChicaPizzaStore extends PizzaStore{
    protected createPizza(type:string):Pizza{
        switch(type){
            case "cheese":
                return new ChicagoCheesePizza();
            default:
                throw new Error("UnknowN NY pizza type");
        }
    }
}