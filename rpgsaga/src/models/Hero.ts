export abstract class Hero {
    protected name: string;
    protected health: number;
    protected power: number;

    constructor(name: string, health: number, power: number) {
        this.name = name;
        this.health = health;
        this.power = power;
    }

    getName(): string { return this.name; }
    getHealth(): number { return this.health; }
    getPower(): number { return this.power; }
    abstract getRole(): string;

    isAlive(): boolean {
        return this.health > 0;
    }

    receiveDamage(amount: number): void {
        this.health = this.health - amount;
        if (this.health < 0) this.health = 0;
    }

    abstract basicAttack(): number;
    abstract specialAction(): { damage: number; enemySkip: boolean };
}