import { LogoImg } from '../../imageComponents';
import styled from 'styled-components';
const LogoContainer = ({ className }) => {
	return (
		<div className={className}>
			<LogoImg />
			<div>
				<div>BERRIES STORE</div>
				<p>самые лучшие ягоды во вселенной</p>
			</div>
		</div>
	);
};

export const Logo = styled(LogoContainer)`
	display: flex;
	align-items: center;
	gap: 0 10px;

	div {
		display: flex;
		flex-direction: column;
		align-items: left;
		font-family: var(--alconika);

		div {
			font-size: 24px;
		}

		p {
			font-size: 16px;
		}
	}
`;
