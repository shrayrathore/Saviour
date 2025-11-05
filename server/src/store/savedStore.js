const fs = require("fs");
const path = require("path");

const DATA_DIR = path.join(__dirname, "../../data");
const SAVED_FILE = path.join(DATA_DIR, "saved.json");

function ensureDataFile() {
	if (!fs.existsSync(DATA_DIR)) {
		fs.mkdirSync(DATA_DIR, { recursive: true });
	}
	if (!fs.existsSync(SAVED_FILE)) {
		fs.writeFileSync(SAVED_FILE, JSON.stringify({ users: {} }, null, 2), "utf-8");
	}
}

function readStore() {
	ensureDataFile();
	const raw = fs.readFileSync(SAVED_FILE, "utf-8");
	return JSON.parse(raw);
}

function writeStore(store) {
	fs.writeFileSync(SAVED_FILE, JSON.stringify(store, null, 2), "utf-8");
}

function getSavedForUser(userId) {
	const store = readStore();
	return store.users[userId] || [];
}

function saveRecipeForUser(userId, recipeId) {
	const store = readStore();
	if (!store.users[userId]) {
		store.users[userId] = [];
	}
	if (!store.users[userId].includes(recipeId)) {
		store.users[userId].push(recipeId);
		writeStore(store);
	}
	return store.users[userId];
}

module.exports = { getSavedForUser, saveRecipeForUser };


