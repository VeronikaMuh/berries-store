import { sessions } from '../sessions';
import { setUserRole } from '../api';
import { ROLE } from '../constants';
export const updateUserRole = async (userSession, userId, newUserRoleId) => {
	const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR];

	if (!sessions.access(userSession, accessRoles)) {
		return {
			error: 'Доступ запрещён',
			res: null,
		};
	}
    
    setUserRole(userId, newUserRoleId);

    return {
        error: null,
        res: true,
    }
};
