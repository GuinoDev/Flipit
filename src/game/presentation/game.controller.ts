import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { createGameDto } from "../application/use-cases/create-game/create-game.dto";
import { CreateGameUseCase } from "../application/use-cases/create-game/create-game.use-case";
import { create } from "domain";
import { PlayGameUseCase } from "../application/use-cases/flip/play-game.use-case";

@Controller('games')
export class GameController {

    constructor(
        private readonly  createGameUseCase: CreateGameUseCase,
        private readonly playGameUseCase: PlayGameUseCase,
    ){}

    @Post('create')
    createGame(@Body() dto: createGameDto) {
        return this.createGameUseCase.execute(dto);
        
    }

    @Patch('play/:id') 
    playGame(@Param('id') id: string) {
        return this.playGameUseCase.execute(id);
    }

}