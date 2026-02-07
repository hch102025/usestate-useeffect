// Imports
import { useState, useEffect } from "react";
import styles from "../styles/CatFacts.module.css";
// --------------------------------------------------------------------------------------------

function CatFacts() {
	// useStates for API, Loading and Error
	const [facts, setFacts] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	// useEffect that runs once during the mounting process.
	useEffect(() => {
		// Fetches from an API with error catching if something goes wrong
		const fetchData = async () => {
			// Resets the useStates just incase
			setLoading(true);
			setError(null);

			// Error managing
			try {
				await fetch("https://catfact.ninja/facts?limit=5")
					.then((res) => res.json())
					.then((list) => {
						setFacts(list.data);
					});
			} catch (error) {
				// Sets the error message in the error useState
				setError(error.message);
			} finally {
				// Removes the "loading..." text.
				setLoading(false);
			}
		};

		// Runs the function
		fetchData();
	}, []);

	return (
		<div className={`${styles.container} container`}>
			<h1>Cat Facts</h1>

			{/* Shows "Loading" if loading is true. Hides the loading text if loading is false */}
			{loading && <h2>Loading....</h2>}

			{/* Shows the error message if error is true. Hides the error text if error is null/false */}
			{error && <p>Error: {error}</p>}

			{/* Shows the fact if facts are true and hides if false.  */}
			{/* Loops through the fact key from the API and returns a list element with the fact. */}
			{facts && (
				<ul>
					{facts.map((fact, index) => {
						return <li key={index}>{fact.fact}</li>;
					})}
				</ul>
			)}
		</div>
	);
}

export default CatFacts;
