const express = require("express");
const auth = require("../middleware/auth");
const { getMoods, getRecommendations } = require("../utils/recommendations");

const router = express.Router();

// List moods
router.get("/", auth, (req, res) => {
  return res.json({ moods: getMoods() });
});

// Recommendations for a mood
router.get("/recommendations", auth, (req, res) => {
  const mood = req.query.mood;
  if (!mood) return res.status(400).json({ message: "mood query param required" });

  return res.json({ mood, recommendations: getRecommendations(mood) });
});

module.exports = router;
