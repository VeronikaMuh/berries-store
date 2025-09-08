import { ACTION_TYPE } from './action-type';

export const setSortOrder = (order) => ({
	type: ACTION_TYPE.SET_SORT_ORDER,
	payload: order,
});
