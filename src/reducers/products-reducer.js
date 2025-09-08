import { ACTION_TYPE } from '../actions';
import { CATEGORIES } from '../constants';
const initialProductsState = {
	products: [],
	selectedCategory: CATEGORIES.ALL,
	sortOrder: 'none',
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
		case ACTION_TYPE.SET_SORT_ORDER:
			return {
				...state,
				sortOrder: action.payload,
			};

		default:
			return state;
	}
};
