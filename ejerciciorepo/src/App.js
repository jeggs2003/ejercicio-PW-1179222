import logo from './logo.svg';
import './App.css';
import Saludo from './Saludo.js';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Javier Godinez - 1179222
        </p>
        <Saludo nombre = "Javier Godinez"/>
      </header>
    </div>
  );
}

export default App;
