import { randomUUID } from "crypto";

export class Id {
    private readonly value: string;

    constructor(assigned?: string) {
        if (assigned) {
            this.value = assigned;
        } else this.value = randomUUID();
    }
    
    static create (): Id {
        return new Id();
    }

    static assign(id: string): Id {
        return new Id (
            id
        );
    }

    getValue (): string {
        return this.value;
    }
}