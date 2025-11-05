import React from "react";

export default function RecipeList({ recipes, onSave }) {
	if (!recipes || recipes.length === 0) {
		return <p className="muted">No recipes yet. Try a search.</p>;
	}
	return (
		<div className="grid">
			{recipes.map((r) => (
				<article key={r.id} className="card">
					<img src={r.image} alt={r.title} className="thumb" />
					<div className="card-body">
						<h3>{r.title}</h3>
						<p className="muted small">{r.ingredients.join(", ")}</p>
						<p>{r.instructions}</p>
						<div className="row end">
							<button className="btn" onClick={() => onSave(r.id)}>Save</button>
						</div>
					</div>
				</article>
			))}
		</div>
	);
}


