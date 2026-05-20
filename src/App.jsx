import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'




function App() {
  const [choice, setChoice] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [result, setResult] = useState("");
  const [show, setShow] = useState(true);

  const convert = () => {
    if (choice === "1") {
      const c = parseFloat(inputValue);
      const f = (c * 9/5) + 32;
      setResult(`Fahrenheit: ${f}`);
    } else if (choice === "2") {
      const f = parseFloat(inputValue);
      const c = (f - 32) * 5/9;
      setResult(`Celsius: ${c}`);
    } else {
      setResult("Invalid choice");
    }
  };

  const reset = () => {
    setChoice("");
    setInputValue("");
    setResult("");
  };

  if (!show) {
    return <h2>Program Ended</h2>;
  }

  return (
    <div className="container">
      <h1>Temperature Converter</h1>

      <select value={choice} onChange={(e) => setChoice(e.target.value)}>
        <option value="">Select Option</option>
        <option value="1">Celsius to Fahrenheit</option>
        <option value="2">Fahrenheit to Celsius</option>
      </select>

      <br /><br />

      <input
        type="number"
        placeholder="Enter temperature"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <br /><br />

      <button onClick={convert}>Convert</button>

      <h2>{result}</h2>

      <button onClick={reset}>Continue</button>
      <button onClick={() => setShow(false)}>No (Exit)</button>
    </div>
  );
}

export default App;