import { ACTION_TYPE } from "./action-type";

export const setSearchValue = (value) => ({
    type: ACTION_TYPE.SET_SEARCH_VALUE,
    payload: value,
})