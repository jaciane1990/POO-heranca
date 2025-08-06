import './App.css'
import {Hamster} from './models/Hamster';

function App() {
  const hamster = new Hamster('Hammy');

  return (
    <div>
      <p>{hamster.emitirSom()}</p>
      <p>{hamster.CommerSemente()}</p>
    </div>
  );
}

export default App