import { useNavigate } from 'react-router-dom';
import { Container, Title, Button } from '../../../../../components';
import loginImage from '../../../../../assets/image/web-account-login.png';
import styled from 'styled-components';

const GuestCartMessageContainer = ({ className }) => {
	const navigate = useNavigate();
	return (
		<div className={className}>
			<Container maxWidth="500px">
				<Title color="var(--gray)">Войдите в аккаут 😕</Title>
				<p className="message-text">
					Вероятней всего, вы не зашли на свою страницу. Для того, чтобы открыть
					раздел корзины, войдите или зарегестрируйтесь.
				</p>
				<img
					className="message-image"
					width="400px"
					src={loginImage}
					alt="login"
				/>

				<Button
					onClick={() => navigate(-1)}
					height="55px"
					borderRadius="30px"
					color="var(--white)"
					backgroundColor="var(--bright-pink)"
				>
					Вернуться назад
				</Button>
			</Container>
		</div>
	);
};

export const GuestCartMessage = styled(GuestCartMessageContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;
	text-align: center;
	width: 100%;

	.message-text {
		margin-top: 20px;
		font-size: 14px;
	}

	.message-image {
		max-width: 100%;
		height: auto;
		margin: 40px 0;
	}
`;
