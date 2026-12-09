'use strict';
let rand = Math.trunc(Math.random() * 4) + 1;
let score = 5;
let highScore = 0;
console.log(rand);

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
function getClass(className) {
  return document.querySelector(className);
}
// note testing
// getClass('.check').addEventListener('click', function () {
//   let input = getClass('.guess').value;
//   console.log(input);
//   console.log(parseInt(input));
// });

getClass('.check').addEventListener('click', function () {
  let input = Number(getClass('.guess').value);
  if (!input) {
    displayMessage('Please input a number');
  }
  //Too low or hight
  else if (input !== rand) {
    if (score > 1) {
      score--;
      displayMessage(input > rand ? 'Too hight' : 'To low');
      getClass('.score').textContent = score;
    } else {
      score = 0;
      displayMessage('You lose the game');
      getClass('.score').textContent = score;
    }
  }
  //Correct number
  else if (input === rand) {
    displayMessage('Correct Number!');
    getClass('body').style.backgroundColor = '#60b347';
    getClass('.number').style.width = '30rem';
    getClass('.number').textContent = rand;

    if (score > highScore) {
      highScore = score;
      getClass('.highscore').textContent = highScore;
    }
  }
});
//Restart game
getClass('.again').addEventListener('click', function () {
  rand = Math.trunc(Math.random() * 4) + 1;
  score = 5;
  getClass('.score').textContent = score;
  displayMessage('Start guessing...');
  getClass('.number').textContent = '?';
  getClass('.guess').value = '';
  getClass('body').style.backgroundColor = '#222';
  getClass('.number').style.width = '15rem';
  console.log(rand);
});
