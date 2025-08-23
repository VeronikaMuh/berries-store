import { useState } from 'react';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Container, Title, Input } from '../../components';
import { useResetForm } from '../../hooks';
import { server } from '../../bff';
import { setUser } from '../../actions';
import { selectUserRole } from '../../selectors';
import styled from 'styled-components';
import { ROLE } from '../../constants';

const regFormSchema = yup.object().shape({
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
	passcheck: yup
		.string()
		.required('Заполните повтор пароля')
		.oneOf([yup.ref('password'), null], 'Повтор пароля не совпадает'),
});

const RegistrationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			login: '',
			password: '',
			passcheck: '',
		},
		resolver: yupResolver(regFormSchema),
	});

	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const [serverError, setServerError] = useState(null);

	useResetForm(reset);

	const onSubmit = ({ login, password }) => {
		server.register(login, password).then(({ error, res }) => {
			if (error) {
				setServerError(`Ошибка зпроса: ${error}`);
				return;
			}
			dispatch(setUser(res));
		});
	};
	const formError =
		errors?.login?.message || errors?.password?.message || errors?.passcheck?.message;
	const errorMesage = formError || serverError;

	if (roleId !== ROLE.GUEST) {
		return <Navigate to="/" />;
	}

	return (
		<Container marginTop="150px" paddingRight="0" paddingLeft="0" maxWidth="450px">
			<div className={className}>
				<Title>Зарегистрируйтесь</Title>
				<p className="form-text">
					Придумайте логин и пароль, чтобы зарегистрироваться:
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
					<Input
						type="text"
						placeholder="Повтор пароля..."
						{...register('passcheck', {
							onChange: () => setServerError(null),
						})}
					/>
					{errorMesage && <div className="error">{errorMesage}</div>}
					<Button
						disabled={!!formError}
						backgroundColor="var(--bright-pink)"
						color="var(--white)"
						type="submit"
					>
						Регистрация
					</Button>
				</form>
			</div>
		</Container>
	);
};

export const Registration = styled(RegistrationContainer)`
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

	.error {
		color: gray;
	}
`;
