import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../../../../actions';
import { Button } from '../../../../components';
import styled from 'styled-components';
import { selectCart } from '../../../../selectors';
const ProductCardContainer = ({ product, className }) => {
	const dispatch = useDispatch();

	const cart = useSelector(selectCart);

	const quantityInCart = cart
		.filter((item) => item.id === product.id)
		.reduce((sum, item) => sum + item.quantity, 0);

	const handleAddToCart = () => {
		dispatch(addToCart(product));
	};

	return (
		<div className={className}>
			<Link to={`/product/${product.id}`}>
				<div className="product_card_img">
					<img src={product.imageUrl} alt="" />
				</div>

				<div className="product_card_title">{product.title}</div>
			</Link>
			<div className="product_card_price_and_button">
				<div className="product_card_price">{Number(product.price)} ₽</div>
				<Button
					onClick={handleAddToCart}
					className="btn-add-product"
					width="150px"
					height="40px"
					borderRadius="30px"
					border="1px solid var(--bright-pink)"
				>
					<span></span>
					Добавить
					{quantityInCart > 0 && <Badge>{quantityInCart}</Badge>}
				</Button>
			</div>
		</div>
	);
};

export const ProductCard = styled(ProductCardContainer)`
	& {
		display: flex;
		max-width: 260px;
		flex-direction: column;
	}

	.product_card_img {
		width: 260px;
		height: 260px;
		img {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	.product_card_title {
		margin: 10px 0;
		font-size: 20px;
		font-weight: 800;
		text-align: center;
		color: var(--black);
	}

	.product_card_price_and_button {
		display: flex;
		margin: 10px 0;
		align-items: center;
		justify-content: space-between;
	}

	.product_card_price {
		font-size: 20px;
		font-weight: 800;
		color: var(--black);
	}

	.btn-add-product {
		position: relative;

		&::before,
		&::after {
			content: '';
			position: absolute;

			top: 19px;
			left: 25px;
			transform: translate(-50%, -50%);
			width: 12px;
			height: 2px;
			background-color: var(--bright-pink); // Цвет плюса
			border-radius: 1px;
			transition: background-color 0.3s ease; // Плавность
		}

		&::after {
			transform: translate(-50%, -50%) rotate(90deg); // Перпендикулярная линия
		}

		&:hover::before,
		&:hover::after {
			background-color: white; // Цвет при наведении
		}
	}

	.btn-add-product:hover {
		background-color: var(--bright-pink);
		color: var(--white);
	}
`;

const Badge = styled.span`
	position: absolute;
	right: 10px;
	top: 50%;
	transform: translateY(-50%);
	background-color: var(--bright-pink);
	color: white;
	font-size: 12px;
	font-weight: 600;
	width: 18px;
	height: 18px;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
`;
