import styled from 'styled-components';
const ButtonContainer = ({ className, children }) => {
	return <button className={className}>{children}</button>;
};

export const Button = styled(ButtonContainer)`
	display: flex;
	padding: 0 18px;
	align-items: center;
	white-space: nowrap;
	gap: ${({ gap = '0 10px' }) => gap};
    height: ${({ height = '50px' }) => height};
	color: ${({ color = 'var(--bright-pink)' }) => color};
	font-weight: ${({ fontWeight = '600' }) => fontWeight};
	border-radius: ${({ borderRadius = '15px' }) => borderRadius};
	border: ${({ border = 'none' }) => border};
	background-color: ${({ backgroundColor = 'var(--white)' }) => backgroundColor};
`;
