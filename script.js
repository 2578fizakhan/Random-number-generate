const generateBtn = document.getElementById('generate');
const minInput = document.getElementById('min');
const maxInput = document.getElementById('max');
const countInput = document.getElementById('count');
const numberDisplay = document.getElementById('number');
const copyBtn = document.getElementById('copyBtn');
const themeToggle = document.getElementById('themeToggle');

// Generate Random Numbers
generateBtn.addEventListener('click', () => {
  const min = parseInt(minInput.value);
  const max = parseInt(maxInput.value);
  let count = parseInt(countInput.value);

  if(isNaN(min) || isNaN(max) || isNaN(count)) {
    alert('Please enter valid numbers!');
    return;
  }
  if(min > max) {
    alert('Minimum cannot be greater than Maximum!');
    return;
  }
  if(count < 1) count = 1;
  if(count > 20) count = 20;

  const numbers = [];
  for(let i=0; i<count; i++) {
    const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    numbers.push(randomNumber);
  }
  numberDisplay.textContent = numbers.join(', ');
});

// Copy to Clipboard
copyBtn.addEventListener('click', () => {
  const text = numberDisplay.textContent;
  if(text && text !== '0') {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  } else {
    alert('Nothing to copy!');
  }
});

// Dark / Light Mode Toggle
themeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
});