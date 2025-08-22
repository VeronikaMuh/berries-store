import { useEffect, useState } from 'react';
import * as yup from 'yup';
import { useDispatch, useStore, useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Container, Title, Input } from '../../components';
import { server } from '../../bff';
import { setUser } from '../../actions';
import { selectUserRole } from '../../selectors';
import styled from 'styled-components';
import { ROLE } from '../../constants';

const authorizationFormSchema = yup.object().shape({
	login: yup
		.string()
		.required('Заполните логин')
		.matches(/^\w+$/, 'Неверный логин допускаются только буквы и цифры')
		.min(6, 'Неверный логин. Минимум 6 символа')
		.max(10, 'Неверный логин. Максимум 10 символов'),

	password: yup
		.string()
		.required('Заполните пароль')
		.matches(
			/^[\w#%]+$/,
			'Неверный пароль допускаются только буквы, цифры и символы # %',
		)
		.min(8, 'Неверный пароль. Минимум 8 символа')
		.max(12, 'Неверный пароль. Максимум 12 символов'),
});

const AuthorizationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
		},
		resolver: yupResolver(authorizationFormSchema),
	});

	const store = useStore();
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const [serverError, setServerError] = useState(null);

	useEffect(() => {
		let currentWasLogout = store.getState().app.wasLogout;

		return store.subscribe(() => {
			let prevWasLogout = currentWasLogout;
			currentWasLogout = store.getState().app.wasLogout;

			if (currentWasLogout !== prevWasLogout) {
				reset();
			}
		});
	}, [reset, store]);

	const onSubmit = ({ login, password }) => {
		server.authorize(login, password).then(({ error, res }) => {
			if (error) {
				setServerError(`Ошибка зпроса: ${error}`);
				return;
			}
			dispatch(setUser(res));
		});
	};
	const formError = errors?.login?.message || errors?.password?.message;
	const errorMesage = formError || serverError;

	const ErrorMessage = styled.div`
		color: var(--gray);
	`;

	if (roleId !== ROLE.GUEST) {
		return <Navigate to="/" />;
	}

	return (
		<Container marginTop="150px" paddingRight="0" paddingLeft="0" maxWidth="450px">
			<div className={className}>
				<Title>Вход в аккаунт</Title>
				<p className="form-text">
					Введите логин и пароль, чтобы войти в аккаунт:
				</p>
				<form onSubmit={handleSubmit(onSubmit)}>
					<Input
						backgroundColor="var(--white)"
						type="text"
						placeholder="Логин..."
						{...register('login', {
							onChange: () => setServerError(null),
						})}
					/>
					<Input
						type="text"
						placeholder="Пароль..."
						{...register('password', {
							onChange: () => setServerError(null),
						})}
					/>
					{errorMesage && <ErrorMessage>{errorMesage}</ErrorMessage>}
					<Button
						disabled={!!formError}
						backgroundColor="var(--bright-pink)"
						color="var(--white)"
						type="submit"
					>
						Войти
					</Button>
					<Link className="register-link" to="/register">
						Регистрация
					</Link>
				</form>
			</div>
		</Container>
	);
};

export const Authorization = styled(AuthorizationContainer)`
	display: flex;
	padding: 30px;
	border-radius: 18px;
	flex-direction: column;
	background-color: var(--white);
	box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
	gap: 10px 0;

	form {
		display: flex;
		flex-direction: column;
		gap: 10px 0;
	}

	.register-link {
		color: var(--black);
	}
`;
