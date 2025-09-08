import { useDispatch } from 'react-redux';
import { setSortOrder } from '../../../../actions';
import { Button } from '../../../../components';
import { ArrowsImg } from '../../../../imageComponents';
import styled from 'styled-components';

const SortingContainer = ({ className }) => {
	const dispatch = useDispatch();

	const handleSort = (order) => {
		dispatch(setSortOrder(order));
	};
	return (
		<div className={className}>
			<Button
				gap="0 10px"
				height="55px"
				color="var(--black)"
				fontWeight="400"
				backgroundColor="var(--transparent-pink)"
			>
				<div>Сортировать по:</div>
				<ArrowsImg />
			</Button>

			<ul className="popup-menu">
				<li>
					<button onClick={() => handleSort('asc')}>По возрастанию</button>
				</li>
				<li>
					<button onClick={() => handleSort('desc')}>По убыванию</button>
				</li>
			</ul>
		</div>
	);
};

export const Sorting = styled(SortingContainer)`
    & {
        position: relative;
	    display: inline-block;

	    &:hover {
	        .popup-menu {
		    opacity: 1;
			visibility: visible;
			transition: visibility 0s linear 0s, opacity 0.3s linear;
		}
    }
        
	.popup-menu {
		opacity: 0;
		z-index: 1000;
		padding: 15px 0;
		margin-top: 10px;
		visibility: hidden;
		position: absolute;
		border-radius: 10px;
		list-style-type: none;
		flex-direction: column;
		box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
		-moz-box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
		transition: visibility 0s linear 0.3s, opacity 0.3s linear;
		-webkit-box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);
		li button {
			display: block;
			padding: 10px 14px;
			color: var(--black);
			text-decoration: none;

			&:hover {
				background-color: var(--transparent-pink);
			}
		}
	}
`;
