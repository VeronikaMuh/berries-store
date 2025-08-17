import { Container } from '../container/Container';
import { Wrapper } from '../wrapper/Wrapper';
import { Button } from '../button/Button';
import { Logo } from '../logo/Logo';
import { Input } from '../input/Input';
import { UserImg, CartImg } from '../../imageComponents';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
const HeaderContainer = ({ className }) => {
	return (
		<div className={className}>
			<Container>
				<Wrapper paddingTop="23px" paddingBottom="23px">
					<Logo />
					<Input />
					<div className="group_buttons">
						<Link to="/login">
							<Button border="solid 1px var(--bright-pink)">
								<UserImg />
								<div>Войти</div>
							</Button>
						</Link>
						<Button
							color="var(--white)"
							fontWeight="800"
							borderRadius="30px"
							gap="0 0"
							backgroundColor="var(--bright-pink)"
						>
							<div className="amount_money">520 ₽</div>
							<div className="amount_products">
								<CartImg />
								<div>3</div>
							</div>
						</Button>
					</div>
				</Wrapper>
			</Container>
		</div>
	);
};

export const Header = styled(HeaderContainer)`
	top: 0;
	position: fixed;
	height: 110px;
	width: 1300px;
	background-color: var(--white);
	box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);

	.group_buttons {
		display: flex;
		gap: 0 20px;
	}

	.amount_money {
		display: flex;
		align-items: center;
	}

	.amount_money::after {
		content: '';
		display: block;
		margin: 13px;
		width: 1px;
		height: 25px;
		margin-bottom: 10px;
		background-color: rgba(255, 255, 255, 0.25);
	}

	.amount_products {
		display: flex;
		align-items: center;
		gap: 0 10px;
	}
`;
