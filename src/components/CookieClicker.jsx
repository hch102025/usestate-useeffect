// Imports
import { useState } from "react";
import styles from "../styles/CookieClicker.module.css";

// ------------------------------------------------------------------------------------------

function CookieClicker() {
	// useState that stores the points
	const [count, setCount] = useState(0);

	// Updates to add to the count whenever the function is activated
	function handleIncrements() {
		setCount((prev) => prev + 1);
	}

	return (
		<div className={`${styles.container} container`}>
			<h1>Cookie Clicker</h1>
			<h2 className={styles.count}>{count}</h2>
			<button onClick={handleIncrements} className={styles.button}>
				<img src="./cookie.png" alt="Image of a cookie" />
			</button>
		</div>
	);
}

export default CookieClicker;
