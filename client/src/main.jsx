import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import App from "./App.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import "./styles.css";

const root = createRoot(document.getElementById("root"));

root.render(
	<React.StrictMode>
		<BrowserRouter>
			<header className="app-header">
				<nav className="nav">
					<Link to="/" className="brand">Saviour Recipes</Link>
					<div className="spacer" />
					<Link to="/">Find Recipes</Link>
					<Link to="/dashboard">Dashboard</Link>
				</nav>
			</header>
			<main className="container">
				<Routes>
					<Route path="/" element={<App />} />
					<Route path="/dashboard" element={<Dashboard />} />
				</Routes>
			</main>
		</BrowserRouter>
	</React.StrictMode>
);


