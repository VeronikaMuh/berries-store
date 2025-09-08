import { ACTION_TYPE } from './action-type';
export const setCategory = (cat) => ({
	type: ACTION_TYPE.SET_CATEGORY,
	payload: cat,
});
