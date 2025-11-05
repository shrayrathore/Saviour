import React, { useMemo, useState } from "react";
import IngredientInput from "./components/IngredientInput.jsx";
import RecipeList from "./components/RecipeList.jsx";
import { searchRecipes, saveRecipe } from "./lib/api.js";

const DEMO_USER = "demo";

export default function App() {
	const [ingredients, setIngredients] = useState([]);
	const [loading, setLoading] = useState(false);
	const [recipes, setRecipes] = useState([]);
	const queryString = useMemo(() => ingredients.join(","), [ingredients]);

	async function handleSearch() {
		setLoading(true);
		try {
			const result = await searchRecipes(queryString);
			setRecipes(result.recipes);
		} finally {
			setLoading(false);
		}
	}

	async function handleSave(recipeId) {
		await saveRecipe(DEMO_USER, recipeId);
		alert("Recipe saved to your dashboard.");
	}

	return (
		<section>
			<div className="hero">
				<div className="badge">Saviour Recipes</div>
				<h1 className="hero-title">Discover dishes from what you have</h1>
				<p className="hero-sub">Type ingredients you own and get instant recipe ideas.</p>
				<div className="search-bar">
					<IngredientInput value={ingredients} onChange={setIngredients} onSearch={handleSearch} loading={loading} />
					<button className="btn primary" onClick={handleSearch} disabled={loading}>{loading ? "Searching..." : "Find Recipes"}</button>
				</div>
			</div>

			<RecipeList recipes={recipes} onSave={handleSave} />
		</section>
	);
}


