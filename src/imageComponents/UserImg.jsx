import styled from 'styled-components';
const UserImgContainer = ({ className }) => {
	return (
		<div className={className}>
			<svg
				width="13"
				height="15"
				viewBox="0 0 13 15"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
			>
				<path
					d="M11.5706 14.2084V12.8195C11.5706 12.0828 11.2921 11.3762 10.7966 10.8553C10.301 10.3343 9.6288 10.0417 8.92793 10.0417H3.64264C2.94177 10.0417 2.2696 10.3343 1.77401 10.8553C1.27842 11.3762 1 12.0828 1 12.8195V14.2084"
					stroke="#EB166E"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<path
					d="M6.28528 7.2639C7.74478 7.2639 8.92793 6.02025 8.92793 4.48612C8.92793 2.952 7.74478 1.70834 6.28528 1.70834C4.82579 1.70834 3.64264 2.952 3.64264 4.48612C3.64264 6.02025 4.82579 7.2639 6.28528 7.2639Z"
					stroke="#EB166E"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</div>
	);
};

export const UserImg = styled(UserImgContainer)`
   
`;
