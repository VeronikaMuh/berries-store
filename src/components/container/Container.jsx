import styled from 'styled-components';
const ContainerContainer = ({ children, error, className }) => {
	return (
		<div className={className}>
			{error ? <p className="error">{error}</p> : children}
		</div>
	);
};

export const Container = styled(ContainerContainer)`
	margin-top: ${({ marginTop = '0' }) => marginTop};
	max-width: ${({ maxWidth = '3264px' }) => maxWidth};
	margin-left: ${({ marginLeft = 'auto' }) => marginLeft};
	margin-right: ${({ marginRight = 'auto' }) => marginRight};
	padding-left: ${({ paddingLeft = '33px' }) => paddingLeft};
	padding-right: ${({ paddingRight = '33px' }) => paddingRight};

	.error {
		font-weight: 500;
		font-size: 32px;
		color: red;
	}
`;
