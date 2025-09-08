import styled from 'styled-components';
const ButtonContainer = ({ className, children, ...props }) => (
	<button type='submit' className={className} {...props}>
		{children}
	</button>
);

export const Button = styled(ButtonContainer)`
	display: flex;
	padding: 0 20px;
	align-items: center;
	white-space: nowrap;
	justify-content: center;
	transition: all 0.2s ease-in-out;
	gap: ${({ gap = '0 10px' }) => gap};
	width: ${({ width = '100%' }) => width};
	height: ${({ height = '50px' }) => height};
	color: ${({ color = 'var(--bright-pink)', disabled }) =>
		disabled ? 'var(--gray)' : color};
	font-weight: ${({ fontWeight = '600' }) => fontWeight};
	border-radius: ${({ borderRadius = '15px' }) => borderRadius};
	border: ${({ border = 'none' }) => border};
	cursor: ${({ cursor = 'pointer', disabled }) => (disabled ? 'not-allowed' : cursor)};
	background-color: ${({ backgroundColor = 'var(--white)', disabled }) =>
		disabled ? 'var(--transparent-pink)' : backgroundColor};
	box-shadow: ${({ boxShadow = 'none' }) => boxShadow};
	&:hover {
		transform: scale(1.05); // Микроскопическое увеличение
		box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
	}
`;
