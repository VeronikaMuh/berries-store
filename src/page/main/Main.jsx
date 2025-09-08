import { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setProducts } from '../../actions';
import { useServerRequest } from '../../hooks';
import { selectCategory, selectProducts, selectSortOrder } from '../../selectors';
import { CATEGORIES } from '../../constants';
import { Container, Wrapper, Title } from '../../components';
import { Categories, Sorting, ProductCard } from './components';
import styled from 'styled-components';
const MainContainer = ({ className }) => {
	const dispatch = useDispatch();
	const requestServer = useServerRequest();
	const products = useSelector(selectProducts);
	const sortOrder = useSelector(selectSortOrder);
	const selectedCategory = useSelector(selectCategory);
	const [errorMessage, setErrorMessage] = useState(null);

	useEffect(() => {
		Promise.all([requestServer('fetchProducts')]).then(([productsRes]) => {
			if (productsRes.error) {
				setErrorMessage(productsRes.error);
				return;
			}
			dispatch(setProducts(productsRes.res));
		});
	}, [requestServer, dispatch]);

	const sortProductByPrice = (products, order) => {
		if (order === 'asc') {
			return [...products].sort((a, b) => Number(a.price) - Number(b.price));
		} else if (order === 'desc') {
			return [...products].sort((a, b) => Number(b.price) - Number(a.price));
		}
		return products;
	};

	const filteredProducts = useMemo(() => {
		if (selectedCategory === CATEGORIES.ALL) {
			return sortProductByPrice(products, sortOrder);
		}
	
		const filteredByCategory = products.filter(
			(product) => product.category === selectedCategory,
		);
		return sortProductByPrice(filteredByCategory, sortOrder);
	}, [products, selectedCategory, sortOrder]);

	return (
		<div className={className}>
			<Container error={errorMessage}>
				<Wrapper paddingTop="40px" paddingBottom="40px">
					<Categories />
					<Sorting />
				</Wrapper>
				<Wrapper
					paddingTop="0"
					paddingBottom="0"
					justifyContent="none"
					flexDirection="column"
				>
					<Title marginBottom="50px">Все ягоды</Title>
					<ul className="products-list">
						{filteredProducts.map((product) => (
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
	.products-list {
		gap: 50px;
		width: 100%;
		margin: auto;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
	}
`;
