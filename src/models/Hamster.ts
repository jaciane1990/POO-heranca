import { Animal } from './Animal';

export class Hamster extends Animal {
  emitirSom(): string {
    return 'ricric!';
  }

  CommerSemente() {
    return `${this.getNome()} Humm...estou de barriga cheia!`;
  } 
}