// ------------------------------------------------------------
// 1. DATA: moods and their Spotify playlists
//    To add your own, copy the link from Spotify:
//    ... > Share > Copy link to playlist
//    The part after /playlist/ is the playlist ID.
// ------------------------------------------------------------
const playlists = {
  celebration: [
    { name: "Happy Hits!", desc: "Hits to boost your mood.", url: "https://open.spotify.com/playlist/37i9dQZF1DXdPec7aLTmlC" },
    { name: "Mood Booster", desc: "Get happy with these feel-good songs.", url: "https://open.spotify.com/playlist/37i9dQZF1DXrxVfibe1L0" }
  ],
  theloveeffect: [
    { name: "Sad Songs", desc: "For the moments you need to feel it.", url: "https://open.spotify.com/playlist/37i9dQZF1DX7qK8ma5wgG1" },
    { name: "Life Sucks", desc: "Songs for the rough days.", url: "https://open.spotify.com/playlist/37i9dQZF1DX3YSRoSdA634" }
  ],
  procastinationcore: [
    { name: "Deep Focus", desc: "Keep calm and focus.", url: "https://open.spotify.com/playlist/37i9dQZF1DWZeKCadgRdKQ" },
    { name: "Peaceful Piano", desc: "Relax and indulge with beautiful piano pieces.", url: "https://open.spotify.com/playlist/37i9dQZF1DX4sWSpwq3LiO" },
    { name: "lofi beats", desc: "Beats to relax and study to.", url: "https://open.spotify.com/playlist/37i9dQZF1DWWQRwui0ExPn" }
  ],
  energeticass: [
    { name: "Beast Mode", desc: "Max out your workout.", url: "https://open.spotify.com/playlist/37i9dQZF1DX76Wlfdnj7AP" },
    { name: "Power Workout", desc: "Pump up the energy.", url: "https://open.spotify.com/playlist/37i9dQZF1DX70RN3TfWWJh" }
  ],
  sleepyyy: [
    { name: "coffee I.", desc: "Have a seat dear.", url: "https://open.spotify.com/playlist/36j6KTmSs12NJkFHa1a7bU" },
    { name: "coffee II.", desc: "darkness darling?", url: "https://open.spotify.com/playlist/25aZJALVJZPOv2SQFqXp03" }
  ]
};

// ------------------------------------------------------------
// 2. GRAB ELEMENTS from the page
// ------------------------------------------------------------
const moodButtons = document.querySelectorAll(".mood-btn");
const resultBox = document.getElementById("result");

// Remember the last playlist so we don't show the same one twice in a row
let lastShown = null;

// ------------------------------------------------------------
// 3. LISTEN for clicks on each mood button
// ------------------------------------------------------------
moodButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const mood = button.dataset.mood; // e.g. "happy"
    setActiveButton(button);
    showPlaylist(mood);
  });
});

// Highlight only the button that was clicked
function setActiveButton(clickedButton) {
  moodButtons.forEach(function (button) {
    button.classList.remove("active");
  });
  clickedButton.classList.add("active");
}

// ------------------------------------------------------------
// 4. PICK a random playlist and SHOW it
// ------------------------------------------------------------
function pickRandom(mood) {
  const options = playlists[mood];

  // If there is only one option, there is nothing else to choose
  if (options.length === 1) {
    return options[0];
  }

  let choice;
  do {
    const randomIndex = Math.floor(Math.random() * options.length);
    choice = options[randomIndex];
  } while (choice.url === lastShown);

  lastShown = choice.url;
  return choice;
}

function showPlaylist(mood) {
  const choice = pickRandom(mood);

  // Turn a normal Spotify link into an embed link (shows a player)
  const embedUrl = choice.url.replace("open.spotify.com/", "open.spotify.com/embed/");

  resultBox.innerHTML =
    '<div class="fade-in">' +
      "<h2>" + choice.name + "</h2>" +
      '<p class="desc">' + choice.desc + "</p>" +
      '<iframe src="' + embedUrl + '" allow="encrypted-media" loading="lazy"></iframe>' +
      '<div class="actions">' +
        '<a class="btn btn-green" href="' + choice.url + '" target="_blank" rel="noopener">Open in Spotify</a>' +
        '<button class="btn btn-outline" id="tryAnother">🔀 Try another</button>' +
      "</div>" +
    "</div>";

  // The "Try another" button is created just now, so we attach its click here
  document.getElementById("tryAnother").addEventListener("click", function () {
    showPlaylist(mood);
  });
}