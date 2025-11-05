import React, { useState } from "react";

export default function IngredientInput({ value, onChange, onSearch, loading }) {
	const [input, setInput] = useState(value.join(", "));

	function applyInput(val) {
		const parts = val
			.split(",")
			.map((s) => s.trim())
			.filter(Boolean);
		onChange(parts);
	}

	return (
		<div className="row gap">
			<input
				className="input"
				placeholder="e.g. tomato, garlic, basil"
				value={input}
				onChange={(e) => {
					setInput(e.target.value);
					applyInput(e.target.value);
				}}
				onKeyDown={(e) => {
					if (e.key === "Enter") onSearch();
				}}
			/>
			<button className="btn" onClick={onSearch} disabled={loading}>
				{loading ? "Searching..." : "Search"}
			</button>
		</div>
	);
}


