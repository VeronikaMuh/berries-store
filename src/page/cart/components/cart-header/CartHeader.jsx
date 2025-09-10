import { useDispatch } from 'react-redux';
import { clearCart } from '../../../../actions';
import { Title } from '../../../../components';
import { CartImg, TrashImg } from '../../../../imageComponents';
import styled from 'styled-components';
const CartHeaderContainer = ({ className, selectUserRole }) => {
	const dispatch = useDispatch();
	return (
		<div className={className}>
			<div className="cart-title">
				<CartImg color="var(--black)" width="30px" height="30px" />
				<Title>Корзина</Title>
			</div>
			{!selectUserRole && (
				<button onClick={() => dispatch(clearCart())}>
					<TrashImg />
					<div>Очистить корзину</div>
				</button>
			)}
		</div>
	);
};

export const CartHeader = styled(CartHeaderContainer)`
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

	.cart-title {
		gap: 0 11px;
		display: flex;
		align-items: center;
	}
`;
