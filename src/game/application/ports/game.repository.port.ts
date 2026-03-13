import { Game } from "src/game/domain/entities/game.entity";
import { Id } from "src/game/domain/value-objects/id.vo";

export interface GameRepositoryPort {
    // Repository methods would be defined here

    save(game: Game): Promise<void>;
    getById(id: Id): Promise<Game>;
}

export const GAME_REPOSITORY = Symbol('GAME_REPOSITORY');

