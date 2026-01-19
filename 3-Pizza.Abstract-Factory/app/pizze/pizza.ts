import { Cheese } from "@/ingredients/Cheese";
import { Dough } from "@/ingredients/Dough";
import {
  ThinCrustDough,
  MarinaraSauce,
  ReggianoCheese,
} from "@/ingredients/ingredients";
import { Sauce } from "@/ingredients/Sauce";

export abstract class Pizza {
  protected name!: string;
  protected dough!:Dough;
  protected sauce!:Sauce;
  protected cheese!:Cheese;

  abstract prepare(): void;

  bake(): void {
    console.log("Bake for 25 minutes at 350");
  }

  cut(): void {
    console.log("Cutting the pizza into diagonal slices");
  }

  box(): void {
    console.log("Place pizza in official PizzaStore box");
  }
}