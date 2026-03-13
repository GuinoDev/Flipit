import { Module } from "@nestjs/common";
import { GameController } from "./presentation/game.controller";
import { CreateGameUseCase } from "./application/use-cases/create-game/create-game.use-case";
import { GAME_REPOSITORY } from "./application/ports/game.repository.port";
import { InMemoryGameRepository } from "./infrastructure/in-memory-game.repository";
import { PlayGameUseCase } from "./application/use-cases/flip/play-game.use-case";

@Module({
    providers: [
        CreateGameUseCase,
        {
            provide: GAME_REPOSITORY,
            useClass: InMemoryGameRepository,
            
        }, PlayGameUseCase,
    ],
    controllers: [GameController]
})
export class GameModule {

}
