// Запрос на добавление пользователя
export const addUser = (login, password) =>
	fetch('http://localhost:3005/users', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			login,
			password,
			role_id: 2,
		}),
	}).then((createdUser) => createdUser.json());
