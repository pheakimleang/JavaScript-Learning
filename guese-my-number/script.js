'use strict';
let rand = Math.trunc(Math.random() * 4) + 1;
let score = 5;
let highScore = 0;
console.log(rand);

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
document.querySelector('.check').addEventListener('click', function () {
  let input = Number(document.querySelector('.guess').value);
  if (!input) {
    displayMessage('Please input a number');
  }
  //Too low or hight
  else if (input !== rand) {
    if (score > 1) {
      score--;
      displayMessage(input > rand ? 'Too hight' : 'To low');
      document.querySelector('.score').textContent = score;
    } else {
      score = 0;
      displayMessage('You lose the game');
      document.querySelector('.score').textContent = score;
    }
  }
  //Correct number
  else if (input === rand) {
    displayMessage('Correct Number!');
    document.querySelector('body').style.backgroundColor = '#60b347';
    document.querySelector('.number').style.width = '30rem';
    document.querySelector('.number').textContent = rand;

    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }
  }
});
//Restart game
document.querySelector('.again').addEventListener('click', function () {
  rand = Math.trunc(Math.random() * 4) + 1;
  score = 5;
  document.querySelector('.score').textContent = score;
  displayMessage('Start guessing...');
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('body').style.backgroundColor = '#222';
  document.querySelector('.number').style.width = '15rem';
  console.log(rand);
});
