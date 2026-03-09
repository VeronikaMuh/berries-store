import { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setProducts } from '../../actions';
import { useServerRequest } from '../../hooks';
import {
	selectCategory,
	selectProducts,
	selectSearchValue,
	selectSortOrder,
} from '../../selectors';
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
	const searchValue = useSelector(selectSearchValue);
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
		let result = products;

		// Фильтр по категории
		if (selectedCategory !== CATEGORIES.ALL) {
			result = result.filter((product) => product.category === selectedCategory);
		}

		if (searchValue.trim() !== '') {
			const searchLower = searchValue.toLowerCase().trim();
			result = result.filter((product) =>
				product.title.toLowerCase().includes(searchLower),
			);
		}

		return sortProductByPrice(result, sortOrder);
	}, [products, selectedCategory, sortOrder, searchValue]);

	const isEmpty = filteredProducts.length === 0;

	return (
		<div className={className}>
			<Container error={errorMessage}>
				{!(searchValue.trim() && isEmpty) && (
					<Wrapper paddingTop="40px" paddingBottom="40px">
						<Categories />
						<Sorting />
					</Wrapper>
				)}
				<Wrapper
					paddingTop="0"
					paddingBottom="0"
					justifyContent="none"
					flexDirection="column"
				>
					{!(searchValue.trim() && isEmpty) && (
						<Title marginBottom="50px">Все ягоды</Title>
					)}

					{isEmpty ? (
						<div className="no-products">
							<Title color="var(--gray)">
								К сожалению, по вашему запросу ничего не найдено
							</Title>
						</div>
					) : (
						<ul className="products-list">
							{filteredProducts.map((product) => (
								<li key={product.id}>
									<ProductCard product={product} />
								</li>
							))}
						</ul>
					)}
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
	.no-products {
		width: 100%;
		text-align: center;
	}
`;
