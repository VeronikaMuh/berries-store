import { useDispatch } from 'react-redux';
import { CrossImg } from '../../../../imageComponents';
import {
	decrementQuantity,
	incrementQuantity,
	removeFromCart,
} from '../../../../actions';
import styled from 'styled-components';
const ProductsListContainer = ({ className, cart }) => {
	const dispatch = useDispatch();

	return (
		<div className={className}>
			{cart.map((product) => (
				<li className="product-item">
					<img src={product.imageUrl} width="100px" />
					<div>{product.title}</div>
					<div className='product-number'>
						<button
							onClick={() => dispatch(decrementQuantity(product.id))}
							className="btn"
						>
							-
						</button>
						<div>{product.quantity}</div>
						<button
							onClick={() => dispatch(incrementQuantity(product.id))}
							className="btn"
						>
							+
						</button>
					</div>
					<div>{Number(product.price) * product.quantity} ₽</div>
					<button
						onClick={() => dispatch(removeFromCart(product.id))}
						className="btn btn-cros"
					>
						<CrossImg />
					</button>
				</li>
			))}
		</div>
	);
};

export const ProductsList = styled(ProductsListContainer)`
	display: flex;
	flex-direction: column;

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
`;
