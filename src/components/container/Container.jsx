import styled from 'styled-components';
const ContainerContainer = ({ children, className }) => {
	return <div className={className}>{children}</div>;
};

export const Container = styled(ContainerContainer)`
	margin-top: ${({ marginTop = '0' }) => marginTop};
	max-width: ${({ maxWidth = '3264px' }) => maxWidth};
	margin-left: ${({ marginLeft = 'auto' }) => marginLeft};
	margin-right: ${({ marginRight = 'auto' }) => marginRight};
	padding-left: ${({paddingLeft = '33px'}) => paddingLeft};
	padding-right: ${({paddingRight = '33px'}) => paddingRight};
`;
