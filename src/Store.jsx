import { Header } from './components';
import { Main } from './page';
import styled from 'styled-components';

const StoreContainer = ({ className }) => {
	return (
		<div className={className}>
			<Header />
			<Main />
		</div>
	);
};

export const Store = styled(StoreContainer)`
	padding: 20px 20px;
`;
