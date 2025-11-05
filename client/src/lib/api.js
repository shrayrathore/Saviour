const BASE = ""; // proxied to server in vite.config.js

export async function searchRecipes(ingredientsCsv) {
	const url = ingredientsCsv ? `${BASE}/api/recipes?ingredients=${encodeURIComponent(ingredientsCsv)}` : `${BASE}/api/recipes`;
	const res = await fetch(url);
	if (!res.ok) throw new Error("Failed to search");
	return res.json();
}

export async function saveRecipe(userId, recipeId) {
	const res = await fetch(`${BASE}/api/saved`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ userId, recipeId })
	});
	if (!res.ok) throw new Error("Failed to save recipe");
	return res.json();
}

export async function getSaved(userId) {
	const res = await fetch(`${BASE}/api/saved?userId=${encodeURIComponent(userId)}`);
	if (!res.ok) throw new Error("Failed to fetch saved");
	return res.json();
}


