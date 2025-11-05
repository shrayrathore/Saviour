import React, { useEffect, useState } from "react";
import { getSaved } from "../lib/api.js";

const DEMO_USER = "demo";

export default function Dashboard() {
	const [recipes, setRecipes] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		(async () => {
			try {
				const res = await getSaved(DEMO_USER);
				setRecipes(res.recipes);
			} finally {
				setLoading(false);
			}
		})();
	}, []);

	if (loading) return <p>Loading...</p>;

	return (
		<section>
			<h1>Your Saved Recipes</h1>
			{recipes.length === 0 ? (
				<p className="muted">You haven't saved any recipes yet.</p>
			) : (
				<ul className="list">
					{recipes.map((r) => (
						<li key={r.id} className="list-item">
							<img src={r.image} alt={r.title} className="avatar" />
							<div>
								<strong>{r.title}</strong>
								<div className="muted small">{r.ingredients.join(", ")}</div>
							</div>
						</li>
					))}
				</ul>
			)}
		</section>
	);
}


