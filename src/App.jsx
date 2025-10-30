import ColoredUppercaseText from './components/ColoredUppercaseText';
import Button from './components/Button';

function App() {
  return (
    <>
      <div>
        <h2>Desafio 1</h2>

        <ColoredUppercaseText text="Olá, mundo React!" color="red" />
        <ColoredUppercaseText text="Olá, mundo React!" />
      </div>
      <div>
        <h2>Desafio 2</h2>

        <Button label="Baixar CV" />
      </div>
    </>
  );
}

export default App;