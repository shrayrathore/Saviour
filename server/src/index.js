const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { RECIPES } = require("./data/recipes");
const { getSavedForUser, saveRecipeForUser } = require("./store/savedStore");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

function normalize(list) {
	return list.map((s) => s.trim().toLowerCase()).filter(Boolean);
}

app.get("/api/health", (_req, res) => {
	res.json({ ok: true });
});

// Search recipes by comma-separated ingredients query param
// Example: /api/recipes?ingredients=tomato,onion
app.get("/api/recipes", (req, res) => {
	const q = (req.query.ingredients || "").toString();
	const wanted = normalize(q.split(","));
	if (wanted.length === 0) {
		return res.json({ recipes: RECIPES, count: RECIPES.length });
	}

	const scored = RECIPES.map((r) => {
		const recipeIngredients = normalize(r.ingredients);
		const matches = wanted.filter((w) => recipeIngredients.includes(w));
		return { recipe: r, score: matches.length };
	})
		.filter((s) => s.score > 0)
		.sort((a, b) => b.score - a.score);

	res.json({ recipes: scored.map((s) => s.recipe), count: scored.length });
});

// Save a recipe for a user
// POST body: { userId: string, recipeId: string }
app.post("/api/saved", (req, res) => {
	const { userId, recipeId } = req.body || {};
	if (!userId || !recipeId) {
		return res.status(400).json({ error: "userId and recipeId are required" });
	}
	const saved = saveRecipeForUser(userId, recipeId);
	res.json({ saved });
});

// Get saved recipes for a user (full objects)
app.get("/api/saved", (req, res) => {
	const userId = (req.query.userId || "").toString();
	if (!userId) {
		return res.status(400).json({ error: "userId is required" });
	}
	const savedIds = getSavedForUser(userId);
	const savedRecipes = RECIPES.filter((r) => savedIds.includes(r.id));
	res.json({ recipes: savedRecipes, count: savedRecipes.length });
});

app.listen(PORT, () => {
	console.log(`API listening on http://localhost:${PORT}`);
});


