console.log("JS LOADED");
let birthMonth = "March";

// Horoscope data
let horoscopes = {
  "January":   { symbol: "♑", sign: "Capricorn" },
  "February":  { symbol: "♒", sign: "Aquarius" },
  "March":     { symbol: "♓", sign: "Pisces" },
  "April":     { symbol: "♈", sign: "Aries" },
  "May":       { symbol: "♉", sign: "Taurus" },
  "June":      { symbol: "♊", sign: "Gemini" },
  "July":      { symbol: "♋", sign: "Cancer" },
  "August":    { symbol: "♌", sign: "Leo" },
  "September": { symbol: "♍", sign: "Virgo" },
  "October":   { symbol: "♎", sign: "Libra" },
  "November":  { symbol: "♏", sign: "Scorpio" },
  "December":  { symbol: "♐", sign: "Sagittarius" }
};

// Array of fortunes
let fortunes = [
  "You will find unexpected luck today.",
  "A new opportunity is waiting for you.",
  "Take time to rest — balance is important.",
  "Someone close to you will bring good news.",
  "Hard work will soon pay off.",
  "Trust your intuition; it will guide you."
];

// Control flow: check if month is valid
if (horoscopes[birthMonth]) {
  let sign = horoscopes[birthMonth];
  
  // Pick a random fortune
  let randomIndex = Math.floor(Math.random() * fortunes.length);
  let randomFortune = fortunes[randomIndex];
  
  console.log(`${sign.symbol} ${sign.sign}`);
  console.log(randomFortune);
} else {
  console.log("Invalid month. Please enter a valid month (e.g., March).");
}

const form = document.getElementById("horoscope");
const input = document.getElementById("birth-month");
const output = document.getElementById("output");

form.addEventListener("submit", (e) => {
  e.preventDefault(); 


  const raw = input.value.trim();
  const month = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase(); 


  if (!horoscopes[month]) {
    output.textContent = "Invalid month. Please enter a valid month (e.g., March).";
    return;
  }

  
  const sign = horoscopes[month]; 
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  const randomFortune = fortunes[randomIndex];

  output.innerHTML = `${sign.symbol} <strong>${sign.sign}</strong>: ${randomFortune}`;
});
