import { ChicagoPizzaStrore } from "./ChicagoPizzaStrore";
import { NYPizzaStore } from "./NYPizzaStore";
//import {ChicagoPizzaStoreFactory, NapoliPizzaStoreFactory} from "./pizza.store";

function main() {
  /*const myStore = new NapoliPizzaStoreFactory();
  const chicagoStore = new ChicagoPizzaStoreFactory();*/

  const nyStore = new NYPizzaStore;
  const chicagoStore = new ChicagoPizzaStrore;

  console.log("---- New York Store ----");
  nyStore.orderPizza("cheese");

  console.log("\n---- Chicago Store ----");
  chicagoStore.orderPizza("cheese");

  /*const pizza1 = myStore.orderPizza("margherita");
  console.log(`Ordered a ${pizza1.getName()}\n`);

  const pizza2 = chicagoStore.orderPizza("veggie");
  console.log(`Ordered a ${pizza2.getName()}\n`);*/
}
main();
