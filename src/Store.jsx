import { Routes, Route } from 'react-router-dom';
import { Header } from './components';
import { Main } from './page';
import styled from 'styled-components';

const StoreContainer = ({ className }) => {
	const Content = styled.div`
		
	`;
	return (
		<div className={className}>
			<Header />
			<Content>
				<Routes>
					<Route path="/" element={<Main />} />
					<Route path="/login" element={<div>Авторизация</div>} />
					<Route path="/register" element={<div>Регистрация</div>} />
					<Route path="/users" element={<div>Пользователи</div>} />
					<Route path="/cart" element={<div>Корзина</div>} />
					<Route path="/product" element={<div>Новый продукт</div>} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
		</div>
	);
};

export const Store = styled(StoreContainer)`
	padding: 20px 20px;
`;
