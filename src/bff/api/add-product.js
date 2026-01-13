export const addProduct = ({ title, price, imageUrl, description }) =>
	fetch('http://localhost:3005/products', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json;charset=utf-8',
		},
		body: JSON.stringify({
			title,
			price,
			description,
			image_url: imageUrl,
		}),
	}).then((createProduct) => createProduct.json());
