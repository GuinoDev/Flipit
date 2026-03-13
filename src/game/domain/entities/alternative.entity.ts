import { AlternativeName } from "../value-objects/alternative-name.vo";
import { Id } from "../value-objects/id.vo";

export class Alternative {
    constructor (
        private readonly id: Id,
        private name: AlternativeName,
    ) {}

    static create(name: AlternativeName): Alternative{
        return new Alternative (
            Id.create(),
            name
        );
    }

    getName(): AlternativeName {
        return this.name;
    }
}
