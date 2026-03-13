import { Injectable, NotFoundException } from "@nestjs/common";
import { GameRepositoryPort } from "../application/ports/game.repository.port";
import { Game } from "../domain/entities/game.entity";
import { Id } from "../domain/value-objects/id.vo";

@Injectable()
export class InMemoryGameRepository implements GameRepositoryPort {
    private games: Game[] = [];

    async save(game: Game): Promise<void> {
        console.log(this.games.push(game));
    }

    async getById(id: Id): Promise<Game> {
        for (let i = 0; i < this.games.length; ++i) {
            console.log(this.games[i].getId().getValue());
        }
        console.log('Inside repo');
        const game = this.games.find(g => g.getId().getValue() === id.getValue());
        console.log('searched game id: ' + id.getValue())
        console.log(undefined == game);
        if (game === undefined) {
            throw new NotFoundException();
        } 
        return game;
    }


}


