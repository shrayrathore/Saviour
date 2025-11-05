// Simple recipe dataset for demo purposes
// Each recipe has id, title, ingredients, instructions, image

/** @type {Array<{id:string,title:string,ingredients:string[],instructions:string,image:string}>} */
const RECIPES = [
	{
		id: "caprese-salad",
		title: "Caprese Salad",
		ingredients: ["tomato", "mozzarella", "basil", "olive oil", "salt", "pepper"],
		instructions: "Slice tomatoes and mozzarella. Layer with basil leaves. Drizzle olive oil, season with salt and pepper.",
		image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80&auto=format&fit=crop"
	},
	{
		id: "garlic-butter-pasta",
		title: "Garlic Butter Pasta",
		ingredients: ["spaghetti", "garlic", "butter", "parmesan", "parsley", "salt", "pepper"],
		instructions: "Cook pasta. Sauté garlic in butter, toss pasta, add parmesan and parsley. Season to taste.",
		image: "https://images.unsplash.com/photo-1521389508051-d7ffb5dc8bbf?w=1200&q=80&auto=format&fit=crop"
	},
	{
		id: "veggie-omelette",
		title: "Veggie Omelette",
		ingredients: ["eggs", "onion", "bell pepper", "spinach", "salt", "pepper", "olive oil"],
		instructions: "Beat eggs, sauté veggies, pour eggs, cook until set. Fold and serve.",
		image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1200&q=80&auto=format&fit=crop"
	},
	{
		id: "tomato-soup",
		title: "Tomato Soup",
		ingredients: ["tomato", "onion", "garlic", "vegetable broth", "olive oil", "cream", "salt", "pepper"],
		instructions: "Sauté onion and garlic, add tomatoes and broth, simmer, blend, finish with cream.",
		image: "https://images.unsplash.com/photo-1505577058444-a3dab90d4253?w=1200&q=80&auto=format&fit=crop"
	},
	{
		id: "chickpea-salad",
		title: "Chickpea Salad",
		ingredients: ["chickpeas", "cucumber", "tomato", "red onion", "lemon", "olive oil", "parsley", "salt", "pepper"],
		instructions: "Combine chopped veggies with chickpeas. Dress with lemon, olive oil, salt, pepper, and parsley.",
		image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1200&q=80&auto=format&fit=crop"
	}
];

module.exports = { RECIPES };


