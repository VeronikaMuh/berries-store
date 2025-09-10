import { useSelector } from 'react-redux';
import { Container } from '../../components';
import { selectCart, selectUserRole } from '../../selectors';
import { CartHeader, ProductsList, CartFooter, CartButtons } from './components';
import styled from 'styled-components';

const CartContainer = ({ className }) => {
	const cart = useSelector(selectCart);
	const roleId = useSelector(selectUserRole);
	const isGuet = roleId === 3;

	return (
		<Container marginTop="100px" maxWidth="820px" paddingRight="0" paddingLeft="0">
			<div className={className}>
				<CartHeader selectUserRole={selectUserRole} />
				{isGuet ? (
					<div>
						Войдите в аккаунт или зарегестри руйтесь, чтобы увидеть корзину
					</div>
				) : cart && cart.length > 0 ? (
					<ProductsList cart={cart} />
				) : (
					<div>Корзина пуста</div>
				)}
				{!isGuet && (
					<>
						<CartFooter cart={cart} />
						<CartButtons cart={cart} />
					</>
				)}
			</div>
		</Container>
	);
};

export const Cart = styled(CartContainer)`
	display: flex;
	flex-direction: column;
`;
