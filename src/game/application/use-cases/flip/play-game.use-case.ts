import { Game } from "src/game/domain/entities/game.entity";
import { GAME_REPOSITORY, GameRepositoryPort } from "../../ports/game.repository.port";
import { Inject, Injectable } from "@nestjs/common";
import { Id } from "src/game/domain/value-objects/id.vo";

@Injectable()
export class PlayGameUseCase {
    constructor (
        @Inject(GAME_REPOSITORY)
        private readonly gameRepository: GameRepositoryPort
    ) {}

    async execute(identifier: string): Promise<Game> {
        const id = Id.assign(identifier);
        console.log("After assign id");
        const game = await this.gameRepository.getById(id);
        return game.flipit(); 
    }
}