'use strict';
// note function
function getClassOnly(className) {
  return document.querySelector(className);
}
function displayNewMessage(className, message) {
  document.querySelector(className).textContent = message;
}
function openModal() {
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
}
function closeModal() {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
}
// note Element
const modal = getClassOnly('.modal');
const overlay = getClassOnly('.overlay');
const btnCloseModal = getClassOnly('.close-modal');
const btnOpenModal = document.querySelectorAll('.show-modal');

btnOpenModal.forEach(btn => {
  btn.addEventListener('click', openModal);
});
btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);
