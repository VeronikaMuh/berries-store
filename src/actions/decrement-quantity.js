import { ACTION_TYPE } from "./action-type";

export const decrementQuantity = (productId) => ({
    type: ACTION_TYPE.DECREMENT_QUANTITY,
    payload: productId,
})