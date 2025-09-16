import styled from 'styled-components';
const CrossImgContainer = ({ className }) => {
	return (
		<div className={className}>
			<svg
				xmlns="http://www.w3.org/2000/svg"
				width="16px"
				height="16px"
				viewBox="0 0 24 24"
			>
				<path
					fill="none"
					stroke="currentColor"
					stroke-linecap="round"
					stroke-width="3"
					d="M20 20L4 4m16 0L4 20"
				/>
			</svg>
		</div>
	);
};
export const CrossImg = styled(CrossImgContainer)``;
