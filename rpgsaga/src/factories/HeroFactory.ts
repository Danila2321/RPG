import { Hero } from "../models/Hero";
import { Knight } from "../models/Knight";
import { Archer } from "../models/Archer";
import { Mage } from "../models/Mage";

const HERO_NAMES: string[] = ["Артур", "Гэндальф", "Эльдар", "Вильямс"];

export class HeroFactory {
    static makeKnight(heroName: string, health: number, power: number): Knight {
        return new Knight(heroName, health, power);
    }

    static makeArcher(heroName: string, health: number, power: number): Archer {
        return new Archer(heroName, health, power);
    }

    static makeMage(heroName: string, health: number, power: number): Mage {
        return new Mage(heroName, health, power);
    }

    static generateRandomSquad(amount: number): Hero[] {
        const squad: Hero[] = [];
        const classes = ["Knight", "Archer", "Mage"];
        
        for (let i = 0; i < amount; i++) {
            const selectedClass = classes[Math.floor(Math.random() * 3)];
            const randomName = HERO_NAMES[Math.floor(Math.random() * HERO_NAMES.length)];
            const randomHealth = Math.floor(Math.random() * 100) + 50;
            const randomPower = Math.floor(Math.random() * 30) + 10;
            
            if (selectedClass === "Knight") {
                squad.push(this.makeKnight(randomName, randomHealth, randomPower));
            } else if (selectedClass === "Archer") {
                squad.push(this.makeArcher(randomName, randomHealth, randomPower));
            } else {
                squad.push(this.makeMage(randomName, randomHealth, randomPower));
            }
        }
        return squad;
    }
}