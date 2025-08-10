import { Button } from '../../../../components';
import styled from 'styled-components';
const ProductCardContainer = ({ product, className }) => {
	return (
		<div className={className}>
			<div className="product_card_img">
				<img src={product.image} alt="" />
			</div>
			<div className="product_card_title">{product.title}</div>
			<div className="product_card_price_and_button">
				<div className="product_card_price">{product.price} ₽</div>
				<Button
					className="btn-add-product"
					width="150px"
					height="40px"
					borderRadius="30px"
					border="1px solid var(--bright-pink)"
				>
					<span></span>
					Добавить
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
	}

	.btn-add-product {
		position: relative;
		transition: all 0.2s ease-in-out;

		&::before,
		&::after {
			content: '';
			position: absolute;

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
		transform: scale(1.05); // Микроскопическое увеличение
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); // Тень
	}
`;
