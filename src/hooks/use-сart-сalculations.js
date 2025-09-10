import { useMemo } from 'react';
export const useCartCalculations = (cart) => {
	return useMemo(() => {
		const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

		const totalPrice = cart.reduce(
			(sum, item) => sum + Number(item.price) * item.quantity,
			0,
		);

		return { totalPrice, totalQuantity };
	}, [cart]);
};
