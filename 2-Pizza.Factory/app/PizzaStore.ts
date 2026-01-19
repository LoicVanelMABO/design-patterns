import { PizzaFactory } from "./PizzaFactory";
import { Pizza } from "./pizze/pizza";

export abstract class PizzaStore{
    private factory: PizzaFactory
    constructor(factory:PizzaFactory){
        this.factory = factory
    }

    orderPizza(type :string):Pizza{
        //const pizza = this.factory.createPizza(type);
        const pizza = this.createPizza(type);
        pizza.prepare();
        pizza.bake();
        pizza.cut();
        pizza.box();

        return pizza;
    }
    protected abstract createPizza(type:string):Pizza;
}