import { forwardRef } from 'react';
import styled from 'styled-components';

const InputContainer = forwardRef(({ className, placeholder, ...props }, ref) => {
	return (
		<div className={className}>
			<input type="text" placeholder={placeholder} {...props} ref={ref} />
		</div>
	);
});

export const Input = styled(InputContainer)`
	input {
		width: 100%;
		height: 50px;
		border: ${({ border = '2px solid var(--light-pink);' }) => border};
		padding: ${({ padding = '10px' }) => padding};
		color: ${({ color = 'var(--black)' }) => color};
		border-radius: ${({ borderRadius = '10px' }) => borderRadius};
		background-color: ${({ backgroundColor = 'var(--white)' }) => backgroundColor};
		&:focus {
			border-color: var(--bright-pink);
		}
`;
