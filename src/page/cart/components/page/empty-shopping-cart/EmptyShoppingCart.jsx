import { Link } from 'react-router-dom';
import { Container, Title, Button } from '../../../../../components';
import emptyCartImage from '../../../../../assets/image/shopping-cart-colour.png';
import styled from 'styled-components';

const EmptyShoppingCartContainer = ({ className }) => {
	return (
		<div className={className}>
			<Container maxWidth="500px">
				<Title color="var(--gray)">Корзина пустая 😕</Title>
				<p className="message-text">
					Вероятней всего, вы не заказывали ещё ягоды. Для того, чтобы заказать
					ягоды, перейди на главную страницу.
				</p>
				<img
					className="message-image"
					width="400px"
					src={emptyCartImage}
					alt="login"
				/>

				<Link to="/">
					<Button
						height="55px"
						borderRadius="30px"
						color="var(--white)"
						backgroundColor="var(--bright-pink)"
					>
						Вернуться на главную
					</Button>
				</Link>
			</Container>
		</div>
	);
};

export const EmptyShoppingCart = styled(EmptyShoppingCartContainer)`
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
