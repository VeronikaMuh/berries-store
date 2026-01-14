import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
	loadProductAsync,
	removeProductAsync,
	CLOSE_MODAL,
	openModal,
	addToCart,
} from '../../actions';
import { useServerRequest } from '../../hooks';
import { useDispatch, useSelector } from 'react-redux';
import { selectProduct } from '../../selectors';
import { Container, Title, Error, Button } from '../../components';
import { ScissorsImg, TrashImg } from '../../imageComponents';
import { selectUserRole } from '../../selectors';
import { AdapterPage } from '../adapter-page/AdapterPage';
import styled from 'styled-components';
import { ROLE } from '../../constants';

const ProductContainer = ({ className }) => {
	const [error, setError] = useState();
	const product = useSelector(selectProduct);
	const params = useParams();
	const roleId = useSelector(selectUserRole);
	const isGuet = roleId === 0 || roleId === 1 || roleId === 2;
	const requestServer = useServerRequest();
	const dispatch = useDispatch();
	const navigate = useNavigate();

	useEffect(() => {
		dispatch(loadProductAsync(requestServer, params.id)).then((productData) => {
			setError(productData.error);
		});
	}, [dispatch, requestServer, params.id]);

	const onProductRemove = (id) => {
		dispatch(
			openModal({
				text: 'Вы дествительно хотите удалить этот товар?',
				// on confirm - при подтверждении
				onConfirm: () => {
					dispatch(removeProductAsync(requestServer, id)).then(() =>
						navigate('/'),
					);
					dispatch(CLOSE_MODAL);
				},
				onCancel: () => dispatch(CLOSE_MODAL),
			}),
		);
	};

	const handleAddToCart = () => {
		dispatch(addToCart(product));
	};

	return (
		<Container marginTop="100px" maxWidth="1020px" paddingRight="0" paddingLeft="0">
			{error ? (
				<Error error={error} />
			) : (
				<>
					{isGuet ? (
						<div className={className}>
							<img
								className="product-image"
								width="400px"
								src={product.imageUrl || null}
							/>
							<div className="content">
								<Title>{product.title}</Title>
								<div className="content-text">{product.description}</div>
								<div className="group-buttons">
									{roleId === ROLE.ADMIN ||
									roleId === ROLE.MODERATOR ? (
										<>
											<Button
												color="var(--white)"
												type="submit"
												backgroundColor="var(--bright-pink)"
												onClick={() =>
													navigate(
														`/product/${product.id}/edit`,
													)
												}
											>
												<ScissorsImg />
												Редактировать
											</Button>

											<Button
												color="var(--white)"
												type="submit"
												backgroundColor="var(--bright-pink)"
												onClick={() =>
													onProductRemove(product.id)
												}
											>
												<TrashImg />
												Удалить
											</Button>
										</>
									) : (
										<Button
											onClick={handleAddToCart}
											color="var(--white)"
											type="submit"
											backgroundColor="var(--bright-pink)"
										>
											Добавить в корзину за {product.price}₽
										</Button>
									)}
								</div>
							</div>
						</div>
					) : (
						<AdapterPage namePage="продукта" />
					)}
				</>
			)}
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
	.group-buttons {
		display: flex;
		gap: 10px;
	}
`;
