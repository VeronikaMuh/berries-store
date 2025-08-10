import styled from 'styled-components';
const WrapperContainer = ({ children, className }) => {
	return <div className={className}>{children}</div>;
};

export const Wrapper = styled(WrapperContainer)`
	display: flex;
	padding-top: ${({ paddingTop }) => paddingTop};
	padding-bottom: ${({ paddingBottom }) => paddingBottom};
	flex-direction: ${({ flexDirection = 'none' }) => flexDirection};
	justify-content: ${({ justifyContent = 'space-between' }) => justifyContent};
`;
