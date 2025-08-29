import { useState, useEffect } from 'react';
import { useServerRequest } from '../../hooks';
import { Title, Container, Content, Button } from '../../components';
import { UserRow } from './components';
import styled from 'styled-components';
import { ROLE } from '../../constants';
const UsersContainer = ({ className }) => {
	const [users, setUsers] = useState([]);
	const [roles, setRoles] = useState([]);
	const [errorMessage, setErrorMessage] = useState(null);
	const [shouldUpdateUserList, setShouldUpdateUserList] = useState(false);

	const requestServer = useServerRequest();

	useEffect(() => {
		Promise.all([requestServer('fetchUsers'), requestServer('fetchRoles')]).then(
			([usersRes, rolesRes]) => {
				if (usersRes.error || rolesRes.error) {
					setErrorMessage(usersRes.error || rolesRes.error);
					return;
				}
				setUsers(usersRes.res);
				setRoles(rolesRes.res);
			},
		);
	}, [requestServer, shouldUpdateUserList]);

	const onUserRemove = (userId) => {
		requestServer('removeUser', userId).then(() => {
			setShouldUpdateUserList(!shouldUpdateUserList);
		});
	};

	return (
		<Container marginTop="150px" paddingRight="0" paddingLeft="0" maxWidth="650px">
			<div className={className}>
				<Content error={errorMessage}>
					<Title color="var(--bright-pink: #eb166e;)">Пользователи</Title>

					<p className="user-text">Все наши клиенты:</p>
					<div>
						{users.map(({ id, login, password, roleId }) => (
							<UserRow
								id={id}
								key={id}
								login={login}
								password={password}
								roleId={roleId}
								roles={roles.filter(
									({ id: roleId }) => roleId !== ROLE.GUEST,
								)}
								onUserRemove={() => onUserRemove(id)}
							/>
						))}
					</div>
				</Content>
			</div>
		</Container>
	);
};
export const Users = styled(UsersContainer)`
	display: flex;
	padding: 30px;
	border-radius: 18px;
	flex-direction: column;
	background-color: var(--white);
	box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
	gap: 10px 0;

	.user-text {
		color: var(--gray);
		font-size: 16px;
		font-weight: 400;
	}
`;
