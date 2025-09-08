import { Button, Container, Title } from '../../components';
import { CartImg, Cross, TrashImg } from '../../imageComponents';
import styled from 'styled-components';

const CartContainer = ({ className }) => {
	return (
		<Container marginTop="100px" maxWidth="820px" paddingRight="0" paddingLeft="0">
			<div className={className}>
				<div className="cart-header">
					<div className="cart-title">
						<CartImg color="var(--black)" width="30px" height="30px" />
						<Title>Корзина</Title>
					</div>
					<button>
						<TrashImg />
						<div>Очистить корзину</div>
					</button>
				</div>
				<ul className="products-list">
					<li className="product-item">
						<img
							src="https://t3.ftcdn.net/jpg/01/70/77/20/360_F_170772019_VZ9jPr6AgLJcbsKHJoRY2Tzu913AxZwI.jpg"
							width="100px"
						/>
						<div className="product-title">Барбарис</div>
						<div className="product-number">
							<button className="btn">-</button>
							<div>2</div>
							<button className="btn">+</button>
						</div>
						<div className="product-price">359₽</div>
						<button className="btn btn-cros">
							<Cross />
						</button>
					</li>

					<li className="product-item">
						<img
							src="https://img.joomcdn.net/c8621d53021ee103c289b980a0e5bf0fc8ccbf7d_1024_1024.jpeg"
							width="100px"
						/>
						<div className="product-title">Смородина</div>
						<div className="product-number">
							<button className="btn">-</button>
							<div>1</div>
							<button className="btn">+</button>
						</div>
						<div className="product-price">560₽</div>
						<button className="btn btn-cros">
							<Cross />
						</button>
					</li>

					<li className="product-item">
						<img
							src="https://img.freepik.com/premium-photo/gooseberry-berries-close-up-white-background_275805-6.jpg?semt=ais_hybrid"
							width="100px"
						/>
						<div className="product-title">Крыжовник</div>
						<div className="product-number">
							<button className="btn">-</button>
							<div>3</div>
							<button className="btn">+</button>
						</div>
						<div className="product-price">890₽</div>
						<button className="btn btn-cros">
							<Cross />
						</button>
					</li>
				</ul>
				<div className="cart-footer">
					<div className="products-number">Всего ягод: 3шт</div>
					<div className="products-price">
						Сумма заказа: <span>1079₽</span>
					</div>
				</div>
				<div className="cart-buttons">
					<Button
						width="210px"
						height="55px"
						borderRadius="30px"
						border="1px solid var(--bright-pink)"
					>
						Вернуться назад
					</Button>
					<Button
						width="210px"
						height="55px"
						borderRadius="30px"
						color="var(--white)"
						backgroundColor="var(--bright-pink)"
					>
						Оплатить сейчас
					</Button>
				</div>
			</div>
		</Container>
	);
};

export const Cart = styled(CartContainer)`
	display: flex;
	flex-direction: column;

	.cart-header {
		display: flex;
		align-items: center;
		padding-bottom: 33px;
		justify-content: space-between;
		border-bottom: 1px solid var(--light-pink);
		button {
			gap: 10px;
			display: flex;
			align-items: center;
			text-decoration: none;
            color: var(--bright-pink);
		}
		button:hover {
			text-decoration: underline;
			color: var(--bright-pink);
		}
	}

	.cart-title {
		gap: 0 11px;
		display: flex;
		align-items: center;
	}

	.products-list {
		display: flex;
		flex-direction: column;
	}

	.product-item {
		display: flex;
		padding: 20px 0;
		font-size: 20px;
		font-weight: 500;
		align-items: center;
		justify-content: space-between;
		border-bottom: 1px solid var(--light-pink);
	}

	.product-number {
		gap: 10px;
		display: flex;
		align-items: center;
	}
	.btn {
		padding: 0;
		width: 32px;
		height: 32px;
		color: var(--white);
		font-size: 22px;
		transition: 0.5s;
		font-weight: 600;
		border-radius: 50%;
		text-align: center;
		background-size: 200% auto;
		box-shadow: 0 0 20px #eee;
		background-image: linear-gradient(
			to right,
			#eb166e 0%,
			#ff4082 51%,
			#eb166e 100%
		);
		transform: scale(1); /* Начальное состояние */
	}
	.btn:active {
		transform: scale(0.9); /* Уменьшение на 10% */
	}
	.btn:hover {
		background-position: right center;
	}

	.btn-cros {
		text-align: center;
		background-image: none;
		color: var(--bright-pink);
		border: 2px solid var(--bright-pink);
	}

	.cart-footer {
		display: flex;
		font-size: 22px;
		margin-top: 63px;
		font-weight: 500;
		align-items: center;
		justify-content: space-between;
	}

	.cart-buttons {
		display: flex;
		margin-top: 60px;
		align-items: center;
		justify-content: space-between;
	}

	.products-price {
		span {
			color: var(--bright-pink);
		}
	}
`;
