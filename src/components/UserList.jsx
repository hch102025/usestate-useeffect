// Imports
import { useState } from "react";
import styles from "../styles/UserList.module.css";
// --------------------------------------------------------------------------

function UserList() {
	// List of users
	const mockData = [
		{ username: "Ola Normann", email: "ola.normann@norge.no" },
		{ username: "Torleif", email: "torleif@kodehode.no" },
		{ username: "Jan Egil", email: "jan.egil@kodehode.no" },
		{ username: "Sander", email: "sander@kodehode.no" },
	];

	// adding the userlist into a useState so that it can be updated when new users are added.
	const [userList, setUserList] = useState(mockData);

	// A useState that
	const [newUser, setNewUser] = useState({});

	function handleUpdate(event) {
		const { name, value } = event.target;
		setNewUser((prev) => ({ ...prev, [name]: value }));
	}

	// Adds new user to the user list and empties out the input field once added.
	function addUser() {
		if (newUser.username && newUser.email) {
			setUserList((prev) => [...prev, newUser]);
			setNewUser({});
		} else {
			alert("Please fill in the input fields.");
		}
	}

	return (
		<div className={`${styles.container} container`}>
			<h1>UserList</h1>

			{/* Loops through the mockData and returns a div with usernames and emails */}
			{userList.map((user, index) => {
				return (
					<div key={index} className={styles.user}>
						<h2>{user.username}</h2>
						<p>{user.email}</p>
					</div>
				);
			})}

			{/* Input fields that updates with every letters added. */}
			<div className={styles.userInput}>
				<input
					type="text"
					placeholder="Username...."
					onChange={handleUpdate}
					name="username"
					value={newUser.username || ""}
				/>

				<input
					type="text"
					placeholder="Email...."
					onChange={handleUpdate}
					name="email"
					value={newUser.email || ""}
				/>

				{/* Adds the new user to the already existing list (...prev)*/}
				<button onClick={addUser}>Add User</button>
			</div>
		</div>
	);
}

export default UserList;
