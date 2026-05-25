import { Hero } from "./Hero";

export class Archer extends Hero {
    private frostUsed: boolean = false;

    getRole(): string {
        return "Лучник";
    }

    basicAttack(): number {
        let extra = this.frostUsed ? 2 : 0;
        return this.power + extra;
    }

    specialAction(): { damage: number; enemySkip: boolean } {
        this.frostUsed = true;
        return { damage: this.power, enemySkip: false };
    }
}