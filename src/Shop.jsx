import { Routes, Route } from 'react-router-dom';
import { Footer, Header, Modal } from './components';
import { Authorization, Cart, Main, Product, Registration, Users } from './page';
import styled from 'styled-components';

const AppColumn = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	width: 1300px;
	min-height: 100%;
	margin: 0 auto;
	background-color: var(--white);
`;

export const Shop = () => {
	const Content = styled.div`
		padding: 120px 0;
	`;
	return (
		<AppColumn>
			<Header />
			<Content>
				<Routes>
					<Route path="/" element={<Main />} />
					<Route path="/login" element={<Authorization />} />
					<Route path="/register" element={<Registration />} />
					<Route path="/users" element={<Users />} />
					<Route path="/cart" element={<Cart />} />
					<Route path="/сheckout" element={<div>Checkout</div>} />
					<Route path="/product/:id" element={<Product />} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
			<Footer />
			<Modal />
		</AppColumn>
	);
};
