import { sessions } from '../sessions';
import { deleteUser } from '../api';
import { ROLE } from '../constants';
export const removeUser = async (userSession, userId, newUserRoleId) => {
    const accessRoles = [ROLE.ADMIN, ROLE.MODERATOR];

    if (!sessions.access(userSession, accessRoles)) {
        return {
            error: 'Доступ запрещён',
            res: null,
        };
    }
    
    deleteUser(userId);

    return {
        error: null,
        res: true,
    }
};
