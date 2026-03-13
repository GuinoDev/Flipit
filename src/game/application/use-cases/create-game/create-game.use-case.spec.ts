import { InMemoryGameRepository } from "src/game/infrastructure/in-memory-game.repository";
import { createGameDto } from "./create-game.dto";
import { CreateGameUseCase } from "./create-game.use-case";


describe ('CreateGameUseCase', () => {
    it ('should create a game and return its id', () => {
        const useCase = new CreateGameUseCase(new InMemoryGameRepository());

        const dto: createGameDto = {
            name: 'Choose a color',
            alternatives: ['Red', 'Blue', 'Green'],
        }
        const gameId = useCase.execute(dto);

        expect(gameId).toBeDefined(); 
    })
})