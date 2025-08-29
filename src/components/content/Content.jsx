import { Title } from '../title/Title';
import styled from 'styled-components';

const Div = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
`;

export const Content = ({ children, error }) => {
	return error ? (
		<Div>
			<Title>Ошибка</Title>
			<div>{error}</div>
		</Div>
	) : (
		children
	);
};
