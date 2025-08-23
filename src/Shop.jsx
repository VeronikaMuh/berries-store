import { Routes, Route } from 'react-router-dom';
import { Footer, Header } from './components';
import { Authorization, Main, Registration } from './page';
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
					<Route path="/users" element={<div>Пользователи</div>} />
					<Route path="/cart" element={<div>Корзина</div>} />
					<Route path="/product" element={<div>Новый продукт</div>} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
			<Footer />
		</AppColumn>
	);
};
