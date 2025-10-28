import { useSelector } from 'react-redux';
import { Container } from '../../components';
import { selectCart, selectUserRole } from '../../selectors';
import { CartHeader, ProductsList, CartFooter, CartButtons } from './components';
import { EmptyShoppingCart } from './components/page';
import { AdapterPage } from '../adapter-page/AdapterPage';
import styled from 'styled-components';

const CartContainer = ({ className }) => {
	const cart = useSelector(selectCart);
	const roleId = useSelector(selectUserRole);
	const isGuet = roleId === 3;

	return (
		<Container marginTop="100px" maxWidth="820px" paddingRight="0" paddingLeft="0">
			<div className={className}>
				{isGuet ? (
					<AdapterPage namePage='корзины' />
				) : (
					<>
						{cart && cart.length > 0 ? (
							<>
								<CartHeader />
								<ProductsList cart={cart} />
								<CartFooter cart={cart} />
								<CartButtons cart={cart} />
							</>
						) : (
							<EmptyShoppingCart />
						)}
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
