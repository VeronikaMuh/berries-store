import { Container, Wrapper, Title } from '../../components';
import { Categories, Sorting, ProductCard } from './components';
import { products } from '../../../defolt_server';
import styled from 'styled-components';
const MainContainer = ({ className }) => {
	return (
		<div className={className}>
			<Container>
				<Wrapper paddingTop="40px" paddingBottom="40px">
					<Categories />
					<Sorting />
				</Wrapper>
				<Wrapper
					paddingTop="0"
					paddingBottom="200px"
					justifyContent="none"
					flexDirection="column"
				>
					<Title marginBottom="150px">Все ягоды</Title>
					<ul className="products-list">
						{products.map((product) => (
							<li key={product.id}>
								<ProductCard product={product} />
							</li>
						))}
					</ul>
				</Wrapper>
			</Container>
		</div>
	);
};

export const Main = styled(MainContainer)`
	background-color: var(--white);
	.products-list {
		gap: 50px;
		width: 100%;
		margin: auto;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
	}
`;
