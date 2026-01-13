/* Через этот прокси будет проходить запросы на 
авторизацию, регистрацию и др запросы, которые 
имеют ограничения по ролям пользователя. */

import {
	authorize,
	logout,
	register,
	fetchRoles,
	fetchUsers,
	fetchProduct,
	fetchProducts,
	updateUserRole,
	removeUser,
	removeProduct,
	saveProduct,
} from './operations';

export const server = {
	authorize,
	logout,
	register,
	fetchRoles,
	fetchUsers,
	fetchProduct,
	fetchProducts,
	updateUserRole,
	removeUser,
	removeProduct,
	saveProduct,
};
