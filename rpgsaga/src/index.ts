import { HeroFactory } from "./factories/HeroFactory";
import { BattleService } from "./services/BattleService";

const participants = HeroFactory.generateRandomSquad(4);
BattleService.runTournament(participants);