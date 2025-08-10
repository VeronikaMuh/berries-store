import { Container } from '../container/Container';
import { Wrapper } from '../wrapper/Wrapper';
import { Button } from '../button/Button';
import { Logo } from '../logo/Logo';
import { Input } from '../input/Input';
import { UserImg, CartImg } from '../../imageComponents';
import styled from 'styled-components';
const HeaderContainer = ({ className }) => {
	return (
		<div className={className}>
			<Container>
				<Wrapper paddingTop="23px" paddingBottom="23px">
					<Logo />
					<Input />
					<div className="group_buttons">
						<Button border="solid 1px var(--bright-pink)">
							<UserImg />
							<div>Войти</div>
						</Button>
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
	background-color: var(--white);
	border-bottom: 1px solid var(--light-gray);
	border-radius: 10px;
	border-bottom-right-radius: 0;
	border-bottom-left-radius: 0;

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
