import { useDispatch } from 'react-redux';
import { Button } from '../../../../components';
import { CATEGORIES } from '../../../../constants';
import { setCategory } from '../../../../actions';
import styled from 'styled-components';
const CategoriesContainer = ({ className }) => {
	const dispatch = useDispatch();

	return (
		<div className={className}>
			<Button
				onClick={() => dispatch(setCategory(CATEGORIES.ALL))}
				width="100px"
				height="46px"
				color="var(--black)"
				fontWeight="800"
				borderRadius="30px"
				backgroundColor="var(--light-pink)"
			>
				Все
			</Button>
			<Button
				onClick={() => dispatch(setCategory(CATEGORIES.TREE))}
				width="100px"
				height="46px"
				color="var(--black)"
				fontWeight="800"
				borderRadius="30px"
				backgroundColor="var(--light-pink)"
			>
				Лесные
			</Button>
			<Button
				onClick={() => dispatch(setCategory(CATEGORIES.GRASS))}
				width="100px"
				height="46px"
				color="var(--black)"
				fontWeight="800"
				borderRadius="30px"
				backgroundColor="var(--light-pink)"
			>
				Садовые
			</Button>
		</div>
	);
};

export const Categories = styled(CategoriesContainer)`
	gap: 0 10px;
	display: flex;
`;
