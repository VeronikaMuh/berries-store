import { useCartCalculations } from '../../../../hooks';
import styled from 'styled-components';
const CartFooterContainer = ({ className, cart }) => {
	const { totalPrice, totalQuantity } = useCartCalculations(cart);
	return (
		<div className={className}>
			<div className="products-number">Всего ягод: {totalQuantity} шт</div>
			<div className="products-price">
				Сумма заказа: <span>{totalPrice} ₽</span>
			</div>
		</div>
	);
};

export const CartFooter = styled(CartFooterContainer)`
	display: flex;
	font-size: 22px;
	margin-top: 63px;
	font-weight: 500;
	align-items: center;
	justify-content: space-between;

	.product-number {
		gap: 10px;
		display: flex;
		align-items: center;
	}

	.products-price {
		span {
			color: var(--bright-pink);
		}
	}
`;
