import { useState, useLayoutEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Input } from '../../components';
import { saveProductAsync } from '../../actions';
import { selectProduct } from '../../selectors';
// import { sanitizeContent } from './utils';
import { useServerRequest } from '../../hooks';
import styled from 'styled-components';

const ProductFormContainer = ({ className }) => {
	const product = useSelector(selectProduct);
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const requestServer = useServerRequest();
	const { id, title, price, imageUrl, description } = product;
	const [imageUrlValue, setImageUrlValue] = useState(imageUrl);
	const [titleValue, setTitleValue] = useState(title);
	const [priceValue, setPriceValue] = useState(price);
	const [descriptionValue, setDescriptionValue] = useState(description);

	// id, title, price, imageUrl, description
	// расскрыть продукт

	const onImageChange = ({ target }) => setImageUrlValue(target.value);
	const onTitleChange = ({ target }) => setTitleValue(target.value);
	const onPriceChange = ({ target }) => setPriceValue(target.value);
	const onDescriptionChange = ({ target }) => setDescriptionValue(target.value);

	useLayoutEffect(() => {
		setImageUrlValue(imageUrl);
		setTitleValue(title);
		setPriceValue(price);
		setDescriptionValue(description);
	}, [imageUrl, title, price, description]);

	const onSave = () => {
		// const newContent = sanitizeContent(contentRef.current.innerHTML);

		dispatch(
			saveProductAsync(requestServer, {
				id,
				imageUrl: imageUrlValue,
				title: titleValue,
				price: priceValue,
				description: descriptionValue,
			}),
		).then(({ id }) => navigate(`/product/${id}`));
	};

	return (
		<Container marginTop="100px" maxWidth="1020px" paddingRight="0" paddingLeft="0">
			<div className={className}>
				<div className="group">
					<div>Адрес изображения:</div>
					<Input
						value={imageUrlValue}
						defaultValue={imageUrl}
						placeholder="Изображение..."
						onChange={onImageChange}
					/>
				</div>

				<div className="group">
					<div>Название продукта:</div>
					<Input
						value={titleValue}
						defaultValue={title}
						placeholder="Заголовок..."
						onChange={onTitleChange}
					/>
				</div>

				<div className="group">
					<div>Цена:</div>
					<Input
						value={priceValue}
						defaultValue={price}
						placeholder="Цена..."
						onChange={onPriceChange}
					/>
				</div>

				<div className="group">
					<div>Описание продукта:</div>
					<textarea
						value={descriptionValue}
						defaultValue={description}
						onChange={onDescriptionChange}
						id="story"
						name="story"
						rows="10"
						cols="33"
					/>
				</div>

				<Button
					onClick={onSave}
					className="button-fixed-center"
					width="20%"
					color="var(--white)"
					fontWeight="800"
					borderRadius="30px"
					gap="0 0"
					backgroundColor="var(--bright-pink)"
				>
					Сохранить
				</Button>
			</div>
		</Container>
	);
};

export const ProductForm = styled(ProductFormContainer)`
	display: flex;
	flex-direction: column;
	gap: 30px 0;

	textarea {
		border: 2px solid var(--light-pink);
		border-radius: 10px;
		padding: 10px;
		outline: none;
		width: 100%;
		&:focus {
			border-color: var(--bright-pink);
		}
	}
	.button-fixed-center {
		margin: 0 auto;
	}
`;
