export const transformProduct = (dbProduct) => ({
	id: dbProduct.id,
	title: dbProduct.title,
	price: dbProduct.price,
    quantity: dbProduct.quantity,
	category: dbProduct.category,
	imageUrl: dbProduct.image_url,
	description: dbProduct.description,
});
