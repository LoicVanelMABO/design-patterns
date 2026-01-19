import { CanFlyDuck } from "./CanFlyDuck";
import { CanNotFlyDuck } from "./CanNotFlyDuck";
import { Mallard } from "./Mallard.duck";
import { PlasticDuck } from "./Plastic.duck";

function main() {
  console.log("Duck Example");

  // Create a Mallard duck
  const mallard = new Mallard(new CanFlyDuck);
  const plastic = new PlasticDuck(new CanNotFlyDuck)
  mallard.display();
  mallard.swim();
  mallard.fly();
  plastic.fly();
}
main();
