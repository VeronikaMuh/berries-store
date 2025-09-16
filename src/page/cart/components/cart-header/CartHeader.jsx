import { useDispatch, useSelector } from 'react-redux';
import { selectUserRole } from '../../../../selectors';
import { clearCart } from '../../../../actions';
import { Title } from '../../../../components';
import { CartImg, TrashImg } from '../../../../imageComponents';
import styled from 'styled-components';
const CartHeaderContainer = ({ className }) => {
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	return (
		<div className={className}>
			{roleId !== 3 && (
				<>
					<div className="cart-title">
						<CartImg color="var(--black)" width="30px" height="30px" />
						<Title>Корзина</Title>
					</div>

					<button onClick={() => dispatch(clearCart())}>
						<TrashImg color="var(--bright-pink)" />
						<div>Очистить корзину</div>
					</button>
				</>
			)}
		</div>
	);
};

export const CartHeader = styled(CartHeaderContainer)`
	display: flex;
	align-items: center;
	padding-bottom: 33px;
	justify-content: space-between;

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
