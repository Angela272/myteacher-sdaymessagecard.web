const messages = [
  "You're the best teacher ever!",
  "Thank you for making learning fun!",
  "Your wisdom lights up our lives!",
  "You inspire us every single day!",
  "We appreciate you, thank you so much!",
  "Teachers plant seeds of knowledge that last a lifetime."
];

function showSurprise() {
  const msg = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById('gratitudeMessage').innerText = msg;
}
