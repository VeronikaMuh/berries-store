import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { loadProductAsync } from '../../actions';
import { useServerRequest } from '../../hooks';
import { useDispatch, useSelector } from 'react-redux';
import { selectProduct } from '../../selectors';
import { Button, Container, Title } from '../../components';
import { ScissorsImg, TrashImg } from '../../imageComponents';
import styled from 'styled-components';

const ProductContainer = ({ className }) => {
	const product = useSelector(selectProduct);

	const params = useParams();

	const requestServer = useServerRequest();
	const dispatch = useDispatch();

	useEffect(() => {
		dispatch(loadProductAsync(requestServer, params.id))
		// .then((productData) => {
		// 	setError(productData.error);
		// 	setIsLoading(false);
		},[dispatch, requestServer, params.id]);

	return (
		<Container marginTop="100px" maxWidth="1020px" paddingRight="0" paddingLeft="0">
			<div className={className}>
				<img className="product-image" width="400px" src={product.imageUrl || null} />
				<div className="content">
					<Title>{product.title}</Title>
					<div className="content-text">{product.description}</div>
					<div className="group-content-buttons">
						<Button
							color="var(--white)"
							type="submit"
							backgroundColor="var(--bright-pink)"
						>
							Добавить в корзину за 799₽
						</Button>
						<Button
							color="var(--white)"
							type="submit"
							backgroundColor="var(--bright-pink)"
						>
							<ScissorsImg />
							Редактировать
						</Button>
						<Button
							color="var(--white)"
							type="submit"
							backgroundColor="var(--bright-pink)"
						>
							<TrashImg />
							Удалить
						</Button>
					</div>
				</div>
			</div>
		</Container>
	);
};

export const Product = styled(ProductContainer)`
	display: flex;
	gap: 0 40px;

	.product-image {
		width: 400px; 
		height: 400px;
		object-fit: cover; 
		object-position: center;
	
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: 20px 0;
	}

	.content-text {
		font-size: 16px;
		font-weight: 400;
		line-height: 24px;
		color: #666666;
	}

	.group-content-buttons {
		display: flex;
		gap: 10px;
	}
`;
