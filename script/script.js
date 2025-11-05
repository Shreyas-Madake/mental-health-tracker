// Get all elements
const entryBox = document.getElementById("entry");
const mood = document.getElementById("mood");
const list = document.getElementById("entriesList");
const quote = document.getElementById("quote");
const suggestion = document.getElementById("suggestion");
const saveBtn = document.getElementById("saveBtn");
const downloadBtn = document.getElementById("downloadBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
const music = document.getElementById("sadMusic");

// Motivational quotes
const quotes = [
  "You are stronger than you think.",
  "Small steps every day matter.",
  "Your feelings are valid.",
  "Be proud of how far you’ve come.",
  "Healing is not linear.",
  "Your mental health matters.",
  "Breathe. You’re doing your best."
];

// Show random quote
function showQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  quote.innerText = quotes[random];
}

// AI Suggestion for mood
function giveSuggestion() {
  const selected = mood.value;
  let advice = "";

  if (selected === "Happy") advice = "Keep spreading positivity! 🌞";
  else if (selected === "Sad") advice = "Take a deep breath and relax 🎧";
  else if (selected === "Anxious") advice = "Try 5 minutes of meditation 🧘‍♀️";
  else if (selected === "Motivated") advice = "Perfect time to chase your goals 🚀";
  else if (selected === "Angry") advice = "Go for a short walk and calm down 🌿";
  else if (selected === "Calm") advice = "Enjoy this peaceful moment ☕";
  else advice = "Stay mindful 💫";

  suggestion.innerText = advice;
}

// Save entry
function saveEntry() {
  const entryText = entryBox.value.trim();
  if (entryText === "") {
    alert("Please write something first!");
    return;
  }

  const data = {
    text: entryText,
    mood: mood.value,
    date: new Date().toLocaleString()
  };

  const entries = JSON.parse(localStorage.getItem("entries")) || [];
  entries.push(data);
  localStorage.setItem("entries", JSON.stringify(entries));

  entryBox.value = "";
  showEntries();
}

// Show all entries
function showEntries() {
  const entries = JSON.parse(localStorage.getItem("entries")) || [];
  list.innerHTML = "";

  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    list.innerHTML +=
      "<li><b>" + e.date + "</b> — <span style='color:#4a4ee3'>" +
      e.mood + "</span><br>" + e.text + "</li>";
  }
}
//pop up after selected sad and music play

mood.onchange = function() {
  if (mood.value === "Sad") {
    popup.style.display = "flex"; // show popup
    music.play();
  } else {
    popup.style.display = "none"; 
    music.pause();
    music.currentTime();//to reset
  }
};

closePopup.onclick = function() {
  popup.style.display = "none"; // close popup
};

// Download journal
function downloadJournal() {
  const entries = JSON.parse(localStorage.getItem("entries")) || [];
  if (entries.length === 0) {
    alert("No journal entries to download!");
    return;
  }

  let content = "🧠 MindEase Journal Entries\n\n";
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    content +=
      "#" + (i + 1) + "\n" +
      "Date: " + e.date + "\n" +
      "Mood: " + e.mood + "\n" +
      "Entry: " + e.text + "\n\n-----------------------------\n\n";
  }

  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "MindEase_Journal.txt";
  link.click();
}

// On page load
window.onload = function() {
  showQuote();
  showEntries();
};

// Button actions
mood.addEventListener("change", giveSuggestion);
saveBtn.addEventListener("click", saveEntry);
downloadBtn.addEventListener("click", downloadJournal);
