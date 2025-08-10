import { Button } from '../../../../components';
import { CATEGORIES } from '../../../../constants';
import styled from 'styled-components';
const CategoriesContainer = ({ className }) => {
	return (
		<div className={className}>
			{CATEGORIES.map((cat, index) => (
				<a key={index}>
					<Button
						height="46px"
						color="var(--black)"
						fontWeight="800"
						borderRadius="30px"
						backgroundColor="var(--light-pink)"
					>
						{cat}
					</Button>
				</a>
			))}
		</div>
	);
};

export const Categories = styled(CategoriesContainer)`
	gap: 0 10px;
	display: flex;
`;
