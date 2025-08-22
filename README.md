Области хранения данных:
- база данных на json-server
- BFF(посредник между сервером и клиентом)
- редакс стор

Сущности приложения:
- пользователь: БД(список пользователь), BFF(сессия текущего), стор(отображение в браузере)
- роль пользователя: БД(список ролей), BFF(сессия пользователя с ролью), стор(использование на клиенте)
- карточки: БД(список карточек), стор(отображение в браузере)

Таблицы БД:
- пользователи - users: id / login / password / role_id
- роли - roles: id / name
- карточки - products: id / title / price / image_url / description

Схема состояния на BFF:
- сессия текущего пользователя: login / password / role

Схема для редакс стора (на клиенте):
- user: id / login / roleId / session
- products: массив products: id / title / price / image_url
- product: id / title / price / image_url / description
- users: массив user: id / login / role