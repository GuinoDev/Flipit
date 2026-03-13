import { Game } from "../entities/game.entity";


export class GameName {
    private readonly value: string; 
    private static readonly MIN_LENGTH = 5;
    private static readonly MAX_LENGTH = 25;

    private constructor(name: string) {
        this.checkName(name);
        this.value = name;
    }

    private checkName(name: string): void {
        const nameSize = name.trim().length;
        if (nameSize>= GameName.MAX_LENGTH || nameSize <= GameName.MIN_LENGTH) {
            throw new Error('Invalid game name format');
        }
    }

    static create(name: string): GameName {
        return new GameName(name);
    }

    getValue(): string {
        return this.value;
    }
}