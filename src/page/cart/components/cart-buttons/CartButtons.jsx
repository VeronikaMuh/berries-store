import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../../../../components';
import styled from 'styled-components';
const CartButtonsContainer = ({ className, cart }) => {
	const navigate = useNavigate();
	return (
		<div className={className}>
			<Button
				onClick={() => navigate(-1)}
				width="210px"
				height="55px"
				borderRadius="30px"
				border="1px solid var(--bright-pink)"
			>
				Вернуться назад
			</Button>
			<Link to="/сheckout">
				<Button
					disabled={!cart.length}
					width="210px"
					height="55px"
					borderRadius="30px"
					color="var(--white)"
					backgroundColor="var(--bright-pink)"
				>
					Оплатить сейчас
				</Button>
			</Link>
		</div>
	);
};

export const CartButtons = styled(CartButtonsContainer)`
	display: flex;
	margin-top: 60px;
	align-items: center;
	justify-content: space-between;
`;
