import './style.css';
import { calculate } from './calculator';

const app = document.querySelector('#app');

app.innerHTML = `
  <div>
    <input id="a" type="number" placeholder="Number 1" />
    <input id="b" type="number" placeholder="Number 2" />

    <select id="op">
      <option value="+">+</option>
      <option value="-">-</option>
      <option value="*">*</option>
    </select>
    
    <button id="calc">Calc</button>
    
    <p id="result"></p>
  </div>
`;

const button = document.querySelector('#calc');

button.addEventListener('click', () => {
  const a = Number(document.querySelector('#a').value);
  const b = Number(document.querySelector('#b').value);
  const op = document.querySelector('#op').value;

  try {
    const result = calculate(a, b, op);
    document.querySelector('#result').textContent = `Result: ${result}`;
  } catch (err) {
    document.querySelector('#result').textContent = err.message;
  }
});
