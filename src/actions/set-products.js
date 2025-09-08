import { ACTION_TYPE } from './action-type';
export const setProducts = (products) => {
	return {
		type: ACTION_TYPE.SET_PRODUCTS,
		payload: products,
	};
};
