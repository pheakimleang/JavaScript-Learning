'use strict';

const rand = Math.floor(Math.random() * 4) + 1;
console.log(rand);
document.querySelector('.check').addEventListener('click', function () {
  let input = parseInt(document.querySelector('.guess').value);
  console.log(typeof input);
  if (!input) {
    document.querySelector('.message').textContent = 'Please input value';
    return;
  } else if (input < rand) {
    document.querySelector('.message').textContent = 'To Low';
    return;
  } else if (input > rand) {
    document.querySelector('.message').textContent = 'Too Hight';
    return;
  }
  document.querySelector('.message').textContent = 'Correct Number';
});
