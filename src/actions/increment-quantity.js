import { ACTION_TYPE } from './action-type';

export const incrementQuantity = (productId) => ({
	type: ACTION_TYPE.INCREMENT_QUANTITY,
	payload: productId,
});
