import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
	selectProducts,
} from '../../selectors';
import { ROLE } from '../../constants';
import { logout, setSearchValue } from '../../actions';
import styled from 'styled-components';
const HeaderContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const roleId = useSelector(selectUserRole);
	const login = useSelector(selectUserLogin);
	const session = useSelector(selectUserSession);
	const cart = useSelector(selectCart);
	const searchValue = useSelector(selectSearchValue);
	const products = useSelector(selectProducts);
	const { totalPrice, totalQuantity } = useCartCalculations(cart);

	const [isFocused, setIsFocused] = useState(false);

	const filteredProducts = searchValue.trim()
		? products?.filter((product) =>
				product.title.toLowerCase().includes(searchValue.toLowerCase().trim()),
			)
		: [];

	const handleSearchChange = (e) => {
		dispatch(setSearchValue(e.target.value));
	};

	const handleFocus = () => {
		setIsFocused(true);
	};

	const handleBlur = (e) => {
		setTimeout(() => setIsFocused(false), 200);
	};

	const handleProductClick = (productId) => {
		setIsFocused(false);
		dispatch(setSearchValue(''));
		navigate(`/product/${productId}`);
	};

	return (
		<>
			{isFocused && <Overlay className="overlay" />}

			<div className={className}>
				<Container>
					<Wrapper paddingTop="23px" paddingBottom="23px" flexDirection="row">
						<Logo />
						<div className="input-wrapper">
							<LoopImg />
							<Input
								className="search-input"
								value={searchValue}
								onChange={handleSearchChange}
								onFocus={handleFocus}
								onBlur={handleBlur}
								backgroundColor="var(--transparent-pink)"
								borderRadius="30px"
								placeholder="Поиск ягоды"
								color="var(--bright-pink)"
								padding="0 40px"
								border="none"
							/>
							{isFocused && filteredProducts.length > 0 && (
								<SuggestionList className="suggestions">
									{filteredProducts.map((product) => (
										<SuggestionItem
											key={product.id}
											onClick={() => handleProductClick(product.id)}
										>
											{product.title}
										</SuggestionItem>
									))}
								</SuggestionList>
							)}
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
		</>
	);
};

const Overlay = styled.div`
	position: fixed;
	top: 0;
	left: 0;
	width: 100vw;
	height: 100vh;
	background-color: rgba(0, 0, 0, 0.3);
	z-index: 999;
	pointer-events: none;
`;

const SuggestionList = styled.ul`
	position: absolute;
	top: 100%;
	left: 0;
	width: 100%;
	margin-height: 200px;
	overflow-y: auto;
	background: white;
	border: 1px solid #ddd;
	border-radius: 8px;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
	list-style: none;
	margin: 8px 0 0;
	padding: 0;
	z-index: 1002;
`;

const SuggestionItem = styled.li`
	padding: 12px 16px;
	cursor: pointer;
	font-size: 14px;
	color: #333;
	border-bottom: 1px solid #f0f0f0;

	&:last-child {
		border-bottom: none;
	}

	&:hover {
		background-color: #f9f9f9;
		color: var(--bright-pink);
	}
`;

export const Header = styled(HeaderContainer)`
	position: relative;
	top: 0;
	z-index: 1000;
	height: 110px;
	width: 100%;
	width: 1300px;
	margin: 0 auto;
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
		z-index: 1000;
	}

	.search-input input {
		position: relative;
		z-index: 1001;
	}

	.btn-enter {
		color: var(--bright-pink);
	}
`;
