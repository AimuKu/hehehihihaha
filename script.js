const nahBtn = document.getElementById('nahBtn');
const yeahBtn = document.getElementById('yeahBtn');
const statusText = document.getElementById('statusText');
const finalText = document.getElementById('finalText');

let clickCount = 0;
let isConverted = false;

function animateShake() {
  nahBtn.classList.add('shake');
  setTimeout(() => {
    nahBtn.classList.remove('shake');
  }, 350);
}

function convertButton() {
  isConverted = true;
  nahBtn.classList.add('converting');
  statusText.textContent = 'Okay, fine... I’m changing. Say it.';

  nahBtn.addEventListener('animationend', function handleConvert() {
    nahBtn.removeEventListener('animationend', handleConvert);
    nahBtn.classList.remove('converting');
    nahBtn.classList.add('converted');
    nahBtn.textContent = 'Hell Yeah';
    statusText.textContent = 'You were right — you’re super cute. Bleeehhhh, Tricked you :3';
    yeahBtn.disabled = true;
    yeahBtn.style.cursor = 'not-allowed';
  });
}

nahBtn.addEventListener('click', (event) => {
  event.preventDefault();
  if (isConverted) return;

  clickCount += 1;
  animateShake();
  statusText.textContent = 'No, you’re cute, stop lying.';

  if (clickCount >= 3) {
    convertButton();
  }
});

yesBtnClicked = false;
yeahBtn.addEventListener('click', () => {
  yesBtnClicked = true;
  statusText.textContent = 'You already know the right answer...';
  finalText.classList.remove('hide');
  finalText.classList.add('show');
  nahBtn.disabled = true;
  nahBtn.style.cursor = 'not-allowed';
});
