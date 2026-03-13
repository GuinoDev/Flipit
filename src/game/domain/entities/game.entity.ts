import { randomInt, randomUUID } from "crypto";
import { GameName } from "../value-objects/game-name.vo";
import { Id } from "../value-objects/id.vo";
import { Alternative } from "./alternative.entity";

export class Game {
    constructor (
        private readonly id: Id,
        private name: GameName,
        private alternatives: Alternative[],
        private readonly createdAt: Date,
        private result: Alternative | null = null,
    ) {}

    static create(name: GameName, alt: Alternative[]): Game {
        
        return new Game (
            Id.create(),
            name, 
            alt, 
            new Date(),
        )
    }

    getId(): Id {
        return this.id;
    }

    getName(): GameName {
        return this.name;
    }

    getAlternatives(): Alternative[] {
        return this.alternatives;
    }

    getCreationDate(): Date {
        return this.createdAt;
    }

    getResult(): Alternative | null {
        return this.result;
    }

    // Deploy business logic inside (no business logic atm)
    flipit(): Game {
        const random = randomInt(0, this.alternatives.length);
        this.result = this.alternatives[random];
        return this;
    }
}