import styled from 'styled-components';
import { Button, Container, Title } from '../../components';
import { CartImg, ScissorsImg, TrashImg } from '../../imageComponents';

const ProductContainer = ({ className }) => {
	return (
		<Container marginTop="100px" maxWidth="1020px" paddingRight="0" paddingLeft="0">
			<div className={className}>
				<img
					className="product-image"
					width="400px"
					src="https://i.pinimg.com/736x/08/d0/7d/08d07d62296bcbc5b10ec575fa87d7ec.jpg"
					alt="product"
				/>
				<div className="content">
					<Title>Облепиха</Title>
					<div className="content-text">
						Витамин C. Помогает организму бороться с инфекциями, снижает
						длительность простудных заболеваний и укрепляет иммунную
						систему.Витамин E. Способствует улучшению состояния кожи и волос:
						помогает сохранить упругость кожи, защищает её от вредного
						воздействия внешних факторов, стимулирует рост волос.  Омега-3 и
						омега-6 жирные кислоты. Необходимы для нормальной работы сердца,
						сосудов и нервной системы. Флавоноиды и антиоксиданты. Помогают
						бороться с воспалениями и защищают клетки от повреждений.
						Клетчатка и биоактивные вещества. Улучшают моторику кишечника,
						защищают слизистую оболочку и нормализуют пищеварение.
					</div>
					<div className="group-content-buttons">
						<Button
							color="var(--white)"
							type="submit"
							backgroundColor="var(--bright-pink)"
						>
							Добавить в корзину за 799₽
						</Button>
						<Button
							color="var(--white)"
							type="submit"
							backgroundColor="var(--bright-pink)"
						>
							<ScissorsImg />
							Редактировать
						</Button>
						<Button
							color="var(--white)"
							type="submit"
							backgroundColor="var(--bright-pink)"
						>
							<TrashImg />
							Удалить
						</Button>
					</div>
				</div>
			</div>
		</Container>
	);
};

export const Product = styled(ProductContainer)`
	display: flex;
	justify-content: space-between;

	.content {
		display: flex;
		flex-direction: column;
		gap: 20px 0;
	}

	.content-text {
		font-size: 16px;
		font-weight: 400;
		line-height: 24px;
		color: #666666;
	}

	.group-content-buttons {
		display: flex;
		gap: 10px;
	}
`;
