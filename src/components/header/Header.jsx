import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useCartCalculations } from '../../hooks';
import { Container } from '../container/Container';
import { Wrapper } from '../wrapper/Wrapper';
import { Button } from '../button/Button';
import { Logo } from '../logo/Logo';
import { Input } from '../input/Input';
import { UserImg, CartImg, LoopImg, PenImg, SettingImg } from '../../imageComponents';
import {
	selectUserRole,
	selectUserLogin,
	selectUserSession,
	selectCart,
	selectSearchValue,
} from '../../selectors';
import { ROLE } from '../../constants';
import { logout, setSearchValue } from '../../actions';
import styled from 'styled-components';
const HeaderContainer = ({ className }) => {
	const dispatch = useDispatch();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);
	const cart = useSelector(selectCart);
	const searchValue = useSelector(selectSearchValue);
	const { totalPrice, totalQuantity } = useCartCalculations(cart);

	const handleSearchChange = (e) => {
		dispatch(setSearchValue(e.target.value));
	};

	return (
		<div className={className}>
			<Container>
				<Wrapper paddingTop="23px" paddingBottom="23px" flexDirection="row">
					<Logo />
					<div className="input-wrapper">
						<LoopImg />
						<Input
							value={searchValue}
							onChange={handleSearchChange}
							backgroundColor="var(--transparent-pink)"
							borderRadius="30px"
							placeholder="Поиск ягоды"
							color="var(--bright-pink)"
							padding="0 40px"
							border="none"
						/>
					</div>
					<div className="group_buttons">
						{roleId === ROLE.GUEST ? (
							<Link className="btn-enter" to="/login">
								<Button border="solid 1px var(--bright-pink)">
									<UserImg />
									Войти
								</Button>
							</Link>
						) : (
							<Button
								border="solid 1px var(--bright-pink)"
								onClick={() => dispatch(logout(session))}
							>
								Выйти {login}
							</Button>
						)}

						{roleId === ROLE.READER || roleId === ROLE.GUEST ? (
							<Link to="/cart">
								<Button
									color="var(--white)"
									fontWeight="800"
									borderRadius="30px"
									gap="0 0"
									backgroundColor="var(--bright-pink)"
								>
									<div className="amount_money">{totalPrice} ₽</div>
									<div className="amount_products">
										<CartImg />
										<div>{totalQuantity}</div>
									</div>
								</Button>
							</Link>
						) : (
							<>
								<Button
									color="var(--white)"
									fontWeight="600"
									borderRadius="30px"
									gap="0 7px"
									backgroundColor="var(--bright-pink)"
								>
									<PenImg />
									Создать
								</Button>

								<Link to="/users">
									<Button boxShadow="0px 5px 10px 2px rgba(34, 60, 80, 0.2)">
										<SettingImg />
									</Button>
								</Link>
							</>
						)}
					</div>
				</Wrapper>
			</Container>
		</div>
	);
};

export const Header = styled(HeaderContainer)`
	top: 0;
	z-index: 1000;
	position: fixed;
	height: 110px;
	width: 1300px;
	background-color: var(--white);
	box-shadow: 0px 5px 10px 2px rgba(34, 60, 80, 0.2);

	.group_buttons {
		display: flex;
		gap: 0 20px;
	}

	.amount_money {
		display: flex;
		align-items: center;
	}

	.amount_money::after {
		content: '';
		display: block;
		margin: 13px;
		width: 1px;
		height: 25px;
		margin-bottom: 10px;
		background-color: rgba(255, 255, 255, 0.25);
	}

	.amount_products {
		display: flex;
		align-items: center;
		gap: 0 10px;
	}

	.input-wrapper {
		position: relative;
		width: 40%;
	}

	.btn-enter {
		color: var(--bright-pink);
	}
`;
