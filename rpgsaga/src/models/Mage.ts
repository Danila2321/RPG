import { Hero } from "./Hero";

export class Mage extends Hero {
    private charmExecuted: boolean = false;

    getRole(): string {
        return "Маг";
    }

    basicAttack(): number {
        return this.power;
    }

    specialAction(): { damage: number; enemySkip: boolean } {
        this.charmExecuted = true;
        return { damage: 0, enemySkip: true };
    }
}