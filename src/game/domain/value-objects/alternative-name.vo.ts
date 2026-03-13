export class AlternativeName {
    private readonly value: string;

    constructor (name: string) {
        this.checkAlternativeName(name);
        this.value = name;
    }
    // check business logic of an alternative name
    private checkAlternativeName(name: string): void {
        if (name.trim().length > 15 || name.trim().length < 3) {
            throw new Error('Alternative name must contain between 3 and 15 characters');
        }
    } 

    static create (name: string): AlternativeName {
        return new AlternativeName(name);
    }
    
    getValue (): string {
        return this.value;
    }
}