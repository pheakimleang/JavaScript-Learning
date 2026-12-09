"use strict";

const bookings = [];
const createBooking = function (flightNum, numPassenger, price) {
  numPassenger = numPassenger || 1;
  price = price || 25;
  const booking = {
    flightNum,
    numPassenger,
    price,
  };
  console.log(booking);
  bookings.push(booking);
};

createBooking("LH");
// console.log("test");

const cafes = {
  cat: "name",
  dog: "name",
  table: 12,
  employee: 12,
};

console.log(cafes.employee);
