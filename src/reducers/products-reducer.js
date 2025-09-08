import { ACTION_TYPE } from '../actions';
import { CATEGORIES } from '../constants';
const initialProductsState = {
	products: [],
	selectedCategory: CATEGORIES.ALL,
};

export const productsReducer = (state = initialProductsState, action) => {
	switch (action.type) {
		case ACTION_TYPE.SET_PRODUCTS:
			return {
				...state,
				products: action.payload,
			};
		case ACTION_TYPE.SET_CATEGORY:
			return {
				...state,
				selectedCategory: action.payload,
			};

		default:
			return state;
	}
};
