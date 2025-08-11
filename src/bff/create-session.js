import { removeProduct } from './session';
import { ROLE } from '../constants';
export const createSession = (roleId) => {
	const session = {
		logout() {
			Object.keys(session).forEach((key) => {
				delete session[key];
			});
		},
	};

	switch (roleId) {
		case ROLE.ADMIN: {
			session.removeProduct = removeProduct;
			break;
		}
		case ROLE.MODERATOR: {
			session.removeProduct = removeProduct;
			break;
		}
		case ROLE.READER: {
			break;
		}
		default:
		// ничего не делаем
	}

	return session;
};
