const hyouji = document.getElementById('hyouji');
const rei = document.getElementById('zero');
const mainasu = document.getElementById('mainasu');
const saigo = hyouji.value.slice(-1);

document.querySelector("#kesu").addEventListener('click', () => {
  kesu();
});
document.querySelector("#kotae").addEventListener('click', () => {
  kotae();
});

function kesu() {
  hyouji.value = '';
}

function kotae() {
  hyouji.value = eval(hyouji.value);
}

document.querySelectorAll(".kazu").forEach(button => {
  button.addEventListener('click', () => {
    kazuire(button.textContent);
  });
});

function kazuire(value) {
  const wakeru = hyouji.value.split(/[\+\-\*\/]/);
  const lastwakeru = wakeru[wakeru.length - 1];
  if (lastwakeru === '0') {
    hyouji.value = hyouji.value.slice(0, -1) + value;
  } else {
    hyouji.value += value;
  }
}

rei.addEventListener('click', () => {
  zero(rei.textContent);
});

function zero(value) {
  const wakeru = hyouji.value.split(/[\+\-\*\/]/);
  const lastwakeru = wakeru[wakeru.length - 1];
  console.log(lastwakeru);
  if (lastwakeru === '0') {
    return
  } else {
    hyouji.value += value;
  }
}
document.querySelectorAll(".kigou").forEach(button => {
  button.addEventListener('click', () => {
    kigou(button.textContent);
  });
});

function kigou(value) {
  const saigo = hyouji.value.slice(-1);
  console.log(saigo)
  if (hyouji.value == 0 || saigo === '*' || saigo === '/' || saigo === '+' || saigo === '-') {
    return
  } else {
    hyouji.value += value;
  }
}
mainasu.addEventListener('click', () => {
  hiku(mainasu.textContent);
});

function hiku(value) {
  const saigo = hyouji.value.slice(-1);
  if (saigo === '+' || saigo === '-') {
    return
  } else {
    hyouji.value += value;
  }
}