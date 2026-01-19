import { FlyStrategy } from "./FlyStrategy";

export class CanFlyDuck implements FlyStrategy{
    canFly(): void {
        console.log("Je peux VOLER...!!!")
    }
}