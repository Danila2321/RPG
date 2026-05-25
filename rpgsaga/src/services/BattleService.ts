import { Hero } from "../models/Hero";
import { LoggerService } from "./LoggerService";

export class BattleService {
    static startBattle(combatant1: Hero, combatant2: Hero): Hero {
        LoggerService.log(`\n(${combatant1.getRole()}) ${combatant1.getName()} vs (${combatant2.getRole()}) ${combatant2.getName()}`);
        
        let turnCounter = 0;
        while (combatant1.isAlive() && combatant2.isAlive()) {
            const currentAttacker = turnCounter % 2 === 0 ? combatant1 : combatant2;
            const currentDefender = turnCounter % 2 === 0 ? combatant2 : combatant1;
            
            const useSpecial = Math.random() < 0.3;
            let actionResult;
            
            if (useSpecial) {
                actionResult = currentAttacker.specialAction();
                if (actionResult.damage > 0) {
                    LoggerService.log(`(${currentAttacker.getRole()}) ${currentAttacker.getName()} использует способность и наносит ${actionResult.damage} урона`);
                } else {
                    LoggerService.log(`(${currentAttacker.getRole()}) ${currentAttacker.getName()} использует способность`);
                }
            } else {
                const attackDamage = currentAttacker.basicAttack();
                actionResult = { damage: attackDamage, enemySkip: false };
                LoggerService.log(`(${currentAttacker.getRole()}) ${currentAttacker.getName()} наносит ${attackDamage} урона`);
            }
            
            currentDefender.receiveDamage(actionResult.damage);
            
            if (!currentDefender.isAlive()) {
                LoggerService.log(`(${currentDefender.getRole()}) ${currentDefender.getName()} погибает`);
                return currentAttacker;
            }
            
            if (actionResult.enemySkip) {
                LoggerService.log(`(${currentDefender.getRole()}) ${currentDefender.getName()} пропускает ход`);
                turnCounter++;
            }
            turnCounter++;
        }
        return combatant1.isAlive() ? combatant1 : combatant2;
    }

    static runTournament(participants: Hero[]): Hero {
        let currentRound = 1;
        let remainingPlayers = [...participants];
        
        while (remainingPlayers.length > 1) {
            LoggerService.log(`\n=== РАУНД ${currentRound} ===`);
            const roundWinners: Hero[] = [];
            for (let i = 0; i < remainingPlayers.length; i += 2) {
                roundWinners.push(this.startBattle(remainingPlayers[i], remainingPlayers[i + 1]));
            }
            remainingPlayers = roundWinners;
            currentRound++;
        }
        
        LoggerService.log(`\n=== ПОБЕДИТЕЛЬ: (${remainingPlayers[0].getRole()}) ${remainingPlayers[0].getName()} ===`);
        return remainingPlayers[0];
    }
}