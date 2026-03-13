import { Game } from "../../../domain/entities/game.entity";
import { createGameDto } from "./create-game.dto";
import { GameName } from "../../../domain/value-objects/game-name.vo";
import { Alternative } from "../../../domain/entities/alternative.entity";
import { AlternativeName } from "../../../domain/value-objects/alternative-name.vo";
import { Id } from "../../../domain/value-objects/id.vo";
import { GAME_REPOSITORY, GameRepositoryPort } from "../../ports/game.repository.port";
import { Injectable, Inject } from "@nestjs/common";

@Injectable()
export class CreateGameUseCase {

    constructor (
        @Inject(GAME_REPOSITORY)
        private readonly gameRepository: GameRepositoryPort){}

    async execute (dto: createGameDto): Promise<Game> {
        const name = GameName.create(dto.name);
        
        const alternatives: Alternative[] = [];
        for (let i = 0; i < dto.alternatives.length; ++i) {
            const alternativeName = AlternativeName.create(dto.alternatives[i]);
            alternatives.push(Alternative.create(alternativeName));
        }

        const game = Game.create(name, alternatives);

        await this.gameRepository.save(game);

        return game;
    } 
}