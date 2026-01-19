import { FlyStrategy } from "./FlyStrategy";

export class CanNotFlyDuck implements FlyStrategy{
    canFly(): void {
        console.log("Je NE peux PAS VOLER...!!!")
    }
}