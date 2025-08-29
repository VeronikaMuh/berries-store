import styled from 'styled-components';
const TitleContainer = ({ className, children }) => {
	return <div className={className}>{children}</div>;
};

export const Title = styled(TitleContainer)`
	& {
		color: ${({ color = 'var(--black)' }) => color};
		font-size: 32px;
		font-weight: 800;
		line-height: 44px;
		margin-bottom: ${({ marginBottom }) => marginBottom};
	}
`;
