import { ACTION_TYPE } from '../actions';
import { CATEGORIES } from '../constants';
const initialProductsState = {
	products: [],
	selectedCategory: CATEGORIES.ALL,
	sortOrder: 'none',
	cart: [],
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
		case ACTION_TYPE.ADD_TO_CART:
			return {
				...state,
				cart: [...state.cart, action.payload],
			};
		case ACTION_TYPE.REMOVE_FROM_CART:
			return {
				...state,
				cart: state.cart.filter((item) => item.id !== action.payload),
			}

		default:
			return state;
	}
};
