import { isString, IsArray, ArrayMinSize, MinLength, IsString } from 'class-validator';


export class createGameDto {
    @IsString()
    @MinLength(5)
    readonly name: string;

    @IsArray()
    @MinLength(2)
    @IsString({each: true})
    readonly alternatives: string[];
}