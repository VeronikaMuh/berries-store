import { useState, useEffect } from 'react';
import styled from 'styled-components';
const WeatherComponents = ({className}) => {
	const [temp, setTemp] = useState(null);
	const apiKey = 'C2PWGRMXE6YCJZ3YFRQSZ8GUX';
	const city = 'Краснодар';

	// useEffect(() => {
	// 	fetch(
	// 		`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?unitGroup=metric&include=current&key=${apiKey}&contentType=json`,
	// 	)
	// 		.then((res) => res.json())
	// 		.then((data) => {
	// 			setTemp(Math.round(data.currentConditions.temp));
	// 		})
	// 		.catch((err) => {
	// 			console.error('Ошибка получения данных погоды:', err.message);
	// 		});
	// }, []);

	// return (
	// 	<div className={className}>
	// 		<div>
	// 			{city}, температура {temp}°C
	// 		</div>
	// 	</div>
	// );
};

export const Weather = styled(WeatherComponents)`
	display: flex;
	max-width: 185px;
	line-height: 22px;
	font-size: 20px;
	font-weight: 600;
	text-align: right;
	align-items: center;
	justify-content: space-between;
`;
