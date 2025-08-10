import { LoopImg } from '../../imageComponents';
import styled from 'styled-components';
const InputContainer = ({ className }) => {
	return (
		<div className={className}>
			<input type="text" placeholder="Поиск ягоды..." />
			<LoopImg />
		</div>
	);
};

export const Input = styled(InputContainer)`
	position: relative;
	width: 50%;

	input {
		width: 100%;
		background-color: var(--transparent-pink);
		height: 50px;
		border-radius: 30px;
		padding: 10px 40px;
		color: var(--bright-pink);
	}
	input::placeholder {
		color: var(--bright-pink);
	}
`;
