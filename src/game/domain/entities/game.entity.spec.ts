import { AlternativeName } from '../value-objects/alternative-name.vo';
import { GameName } from '../value-objects/game-name.vo'
import { Id } from '../value-objects/id.vo';
import { Alternative } from './alternative.entity';
import { Game } from './game.entity';

// Happy case
describe('Game Entity', () => {
    it('should create a game using static factory method', () => {
        const name = GameName.create('My Game');
        const N = 2;
        const alternatives: Alternative[] = [];
        for (let i = 0; i < N; i++) {
            const idAlt = Id.create();
            const nameA = AlternativeName.create("Alt " + i);
            const alt = Alternative.create(nameA);
            alternatives.push(alt);
        }
        const game = Game.create(name,alternatives);
        expect(game).toBeInstanceOf(Game);
        expect(game.getName()).toBe(name); // Check name
        //console.log('Created at: ' + game.getCreationDate().toDateString()); // Prints date as string
        expect(game.getAlternatives()).toBe(alternatives); // Check alternatives
        expect(game.getResult()).toBeNull(); // Check result is null (no flipit yet)
        
    })
})

describe('Game Entity', () => {
    it('should try to create a game with game name incorrect format', () => {
        expect(() => GameName.create('y')).toThrow('Invalid game name format');
    })
})

describe('Game Entity', () => {
    it('should start a game and make a flip on the alternatives to choose a result', () => {
        const name = GameName.create('Cold or hot');
        const N = 5;
        const alternatives: Alternative[] = [];
        for (let i = 0; i < N; i++) {
            const nameA = AlternativeName.create("Alt " + i);
            const alt = Alternative.create(nameA);
            alternatives.push(alt);
        }

        const game = Game.create(name, alternatives);
        game.flipit();
        
        expect(alternatives).toContain(game.getResult());
    })
})
