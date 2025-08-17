import styled from 'styled-components';
const ButtonContainer = ({ className, children }) => {
	return <button className={className}>{children}</button>;
};

export const Button = styled(ButtonContainer)`
	display: flex;
	padding: 0 18px;
	align-items: center;
	white-space: nowrap;
	transition: all 0.2s ease-in-out;
	gap: ${({ gap = '0 10px' }) => gap};
	height: ${({ height = '50px' }) => height};
	color: ${({ color = 'var(--bright-pink)' }) => color};
	font-weight: ${({ fontWeight = '600' }) => fontWeight};
	border-radius: ${({ borderRadius = '15px' }) => borderRadius};
	border: ${({ border = 'none' }) => border};
	background-color: ${({ backgroundColor = 'var(--white)' }) => backgroundColor};

	&:hover {
		transform: scale(1.05); // Микроскопическое увеличение
		box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
	}
`;
