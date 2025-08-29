import { useState } from 'react';
import { useServerRequest } from '../../../../hooks';
import { Button } from '../../../../components';
import { TrashImg } from '../../../../imageComponents';
import styled from 'styled-components';
const UserRowContainer = ({
	id,
	roles,
	login,
	password,
	className,
	roleId: userRoleId,
	onUserRemove,
}) => {
	const [initialRoleId, setInitialRoleId] = useState(userRoleId);
	const [selectedRoleId, setSelectedRoleId] = useState(userRoleId);
	const requestServer = useServerRequest();

	const onRoleChange = ({ target }) => {
		setSelectedRoleId(Number(target.value));
	};

	const onRoleSave = (userId, newUserRoleId) => {
		requestServer('updateUserRole', userId, newUserRoleId).then(() => {
			setInitialRoleId(newUserRoleId);
		});
	};

	const isSaveButtonDisabled = selectedRoleId === initialRoleId;
	return (
		<div className={className}>
			<div className="user-data">
				<div className="login-column">{login}</div>
				<div className="password-column">{password}</div>
				<div className="role_id-column">
					<select value={selectedRoleId} onChange={onRoleChange}>
						{roles.map(({ id: roleId, name: roleName }) => (
							<option key={roleId} value={roleId}>
								{roleName}
							</option>
						))}
					</select>
				</div>
				<Button
					width="100px"
					borderRadius="30px"
					boxShadow="0px 5px 10px 2px rgba(34, 60, 80, 0.2)"
					disabled={isSaveButtonDisabled}
					onClick={() => onRoleSave(id, selectedRoleId)}
				>
					Сохранить
				</Button>
				<Button onClick={onUserRemove} width="50px" borderRadius="50%">
					<TrashImg />
				</Button>
			</div>
		</div>
	);
};

export const UserRow = styled(UserRowContainer)`
	.user-data {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-top: 15px;
		border-bottom: 1px solid #e6e6e6;
	}
	.role_id-column {
		display: flex;
		align-items: center;
		gap: 0 10px;
		select {
			width: 107px;
		}
	}
`;
