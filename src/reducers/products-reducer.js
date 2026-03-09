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
			const existingItemIndex = state.cart.findIndex(
				(item) => item.id === action.payload.id,
			);
			if (existingItemIndex !== -1) {
				return {
					...state,
					cart: state.cart.map((item, index) =>
						index === existingItemIndex
							? { ...item, quantity: item.quantity + 1 }
							: item,
					),
				};
			} else {
				return {
					...state,
					cart: [...state.cart, { ...action.payload, quantity: 1 }],
				};
			}

		case ACTION_TYPE.REMOVE_FROM_CART:
			return {
				...state,
				cart: state.cart.filter((item) => item.id !== action.payload),
			};
		case ACTION_TYPE.INCREMENT_QUANTITY:
			return {
				...state,
				cart: state.cart.map((item) =>
					item.id === action.payload
						? { ...item, quantity: item.quantity + 1 }
						: item,
				),
			};
		case ACTION_TYPE.DECREMENT_QUANTITY:
			return {
				...state,
				cart: state.cart
					.map((item) =>
						item.id === action.payload
							? { ...item, quantity: Math.max(1, item.quantity - 1) }
							: item,
					)
					.filter((item) => item.quantity > 0),
			};
		case ACTION_TYPE.CLEAR_CART:
			return {
				...state,
				cart: [],
			};

		default:
			return state;
	}
};
