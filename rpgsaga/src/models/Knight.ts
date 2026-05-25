import { Hero } from "./Hero";

export class Knight extends Hero {
    getRole(): string {
        return "Рыцарь";
    }

    basicAttack(): number {
        return this.power;
    }

    specialAction(): { damage: number; enemySkip: boolean } {
        const bonusDamage = Math.floor(this.power * 1.3);
        return { damage: bonusDamage, enemySkip: false };
    }
}