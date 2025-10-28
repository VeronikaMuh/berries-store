import { Title } from '../title/Title';
import styled from 'styled-components';

const ErrorContainer = ({ error, className }) =>
	error && (
		<div className={className}>
			<Title>Ошибка</Title>
			<div>
				<b>404 </b>
				{error}
			</div>
		</div>
	);

export const Error = styled(ErrorContainer)`
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding-top: 100px;
`;
