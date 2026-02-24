const RECS = {
  Focused: [
    { title: "Weightless", artist: "Marconi Union" },
    { title: "Time", artist: "Hans Zimmer" },
    { title: "Lo-fi Study Mix", artist: "Various" }
  ],
  Relaxed: [
    { title: "Sunset Lover", artist: "Petit Biscuit" },
    { title: "Holocene", artist: "Bon Iver" },
    { title: "Bloom", artist: "The Paper Kites" }
  ],
  Happy: [
    { title: "Can't Stop the Feeling!", artist: "Justin Timberlake" },
    { title: "Good as Hell", artist: "Lizzo" },
    { title: "Levitating", artist: "Dua Lipa" }
  ],
  Sad: [
    { title: "Someone Like You", artist: "Adele" },
    { title: "Fix You", artist: "Coldplay" },
    { title: "The Night We Met", artist: "Lord Huron" }
  ]
};

function getMoods() {
  return Object.keys(RECS);
}

function getRecommendations(mood) {
  return RECS[mood] || [];
}

module.exports = { getMoods, getRecommendations };
