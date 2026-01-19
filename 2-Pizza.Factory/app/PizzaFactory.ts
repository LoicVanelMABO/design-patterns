import { cheesePizza } from "./pizze/cheese.pizza";
import { pepperoni } from "./pizze/pepperoni";
import { Pizza } from "./pizze/pizza";

export class PizzaFactory {
    createPizza(type : String) : Pizza{
        switch(type){
            case "cheese":
                this.createCheesePizza;
            case "pepperoni":
                this.createPeperonniPizza
            default:
                throw new Error("type de pizza inconnu");
        }
    }
    createCheesePizza(){
        return new cheesePizza();
    }
    createPeperonniPizza(){
        return new pepperoni();
    }
}