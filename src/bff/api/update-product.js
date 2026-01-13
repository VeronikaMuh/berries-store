export const updateProduct = ({ id, title, price, imageUrl, description }) =>
	fetch(`http://localhost:3005/products/${id}`, {
		method: 'PATCH',
		headers: {
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			title,
            price,
			description,
			image_url: imageUrl,
		}),
	}).then((loadedProduct) => loadedProduct.json());
