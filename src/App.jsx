// Imports
import "./App.css";
import CatFacts from "./components/CatFacts";
import CookieClicker from "./components/CookieClicker";
import UserList from "./components/UserList";
// -----------------------------------------------------------------------------------

function App() {
	return (
		<>
			<h1>useState and useEffect</h1>
			<CookieClicker />
			<CatFacts />
			<UserList />
		</>
	);
}

export default App;
