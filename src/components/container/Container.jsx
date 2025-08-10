import styled from 'styled-components';
const ContainerContainer = ({ children, className }) => {
	return <div className={className}>{children}</div>;
};

export const Container = styled(ContainerContainer)`
	max-width: 3264px;
	margin-left: auto;
	margin-right: auto;
	padding-left: 33px;
	padding-right: 33px;
`;
