import { Container } from '../container/Container';
import { Wrapper } from '../wrapper/Wrapper';
import { Logo } from '../logo/Logo';
import { Weather } from './components';
import styled from 'styled-components';
const FooterContainer = ({ className }) => {
	const temp = '23';
	return (
		<div className={className}>
			<Container>
				<Wrapper paddingTop="23px" paddingBottom="23px">
					<Logo />
					<div className="address">
						Ждем вас по адресу: Краснодар, улица Калатушкина 13
					</div>
					<Weather />
				</Wrapper>
			</Container>
		</div>
	);
};

export const Footer = styled(FooterContainer)`
	height: 110px;
	width: 1300px;
	background-color: var(--white);
	box-shadow: 0px -5px 10px 2px rgba(34, 60, 80, 0.2);

	.address {
		width: 341px;
		line-height: 22px;
		font-size: 20px;
		font-weight: 600;
		text-align: center;
	}

	
`;
