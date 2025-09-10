import { useDispatch, useSelector } from 'react-redux';
import { incrementQuantity, decrementQuantity } from '../../actions';
import { Button, Container, Title } from '../../components';
import { CartImg, Cross, TrashImg } from '../../imageComponents';
import { selectCart } from '../../selectors';
import styled from 'styled-components';
import { removeFromCart } from '../../actions';

const CartContainer = ({ className }) => {
	const cart = useSelector(selectCart);
	const dispatch = useDispatch();

	const getTotalPrice = () => {
		return cart.reduce(
			(total, item) => total + Number(item.price) * item.quantity,
			0,
		);
	};

	const getTotalQuantity = () => {
		return cart.reduce((total, item) => total + item.quantity, 0);
	};
	console.log(cart);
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
				{cart && (
					<ul className="products-list">
						{cart.map((product) => (
							<li className="product-item">
								<img src={product.imageUrl} width="100px" />
								<div className="product-title">{product.title}</div>
								<div className="product-number">
									<button
										onClick={() =>
											dispatch(decrementQuantity(product.id))
										}
										className="btn"
									>
										-
									</button>
									<div>{product.quantity}</div>
									<button
										onClick={() =>
											dispatch(incrementQuantity(product.id))
										}
										className="btn"
									>
										+
									</button>
								</div>
								<div className="product-price">
									{Number(product.price) * product.quantity} ₽
								</div>
								<button
									onClick={() => dispatch(removeFromCart(product.id))}
									className="btn btn-cros"
								>
									<Cross />
								</button>
							</li>
						))}
					</ul>
				)}
				<div className="cart-footer">
					<div className="products-number">Всего ягод: {getTotalQuantity()} шт</div>
					<div className="products-price">
						Сумма заказа: <span>{getTotalPrice()} ₽</span>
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
