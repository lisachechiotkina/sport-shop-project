# Магазин спорттоваров (Sport Shop API)

## Название и описание проекта

REST API для учёта спортивных товаров и их категорий, прайс-листов, клиентов,
сотрудников, заказов, складских остатков и резервов. Приложение позволяет
создавать, читать, обновлять и удалять записи, искать товары по категории и
бренду, получать состав заказа и просматривать историю его статусов.

**Технологии** — Node.js, Express, PostgreSQL, Sequelize, Docker Compose,
Swagger и Git.

### Сущности базы данных

| Сущность | Имя модели Sequelize | Таблица PostgreSQL |
| --- | --- | --- |
| Группа товара | `goodsgroup` | `goodsgroups` |
| Товар | `goods` | `goods` |
| Продажа (заказ) | `order` | `orders` |
| Список цен | `price_list` | `price_lists` |
| Склад | `warehouse` | `warehouses` |
| Остаток | `stock` | `stocks` |
| Клиент | `customer` | `customers` |
| Сотрудник | `employee` | `employees` |
| Позиция заказа | `order_item` | `order_items` |
| Товар в списке цен | `price_item` | `price_items` |
| Резерв позиции заказа | `reservation` | `reservations` |
| История статусов заказа | `order_event` | `order_events` |

### Схема базы данных

*Концептуальная модель проекта из лабораторной работы № 9.*

![Схема базы данных «Магазин спорттоваров» с 12 сущностями](docs/db-schema.jpg)

### Версия проекта

Примеры Swagger UI и постраничной выгрузки относятся к версии проекта после
лабораторной работы № 13. Для этих возможностей нужен рабочий каталог с её
изменениями.

## Инструкции по установке

Понадобятся Git и запущенный Docker Desktop с Docker Compose. Для установки
зависимостей на macOS также нужен Node.js 22 с npm. Docker устанавливает
зависимости внутри образа при сборке.

### Получение проекта и зависимостей

```bash
git clone https://github.com/lisachechiotkina/sport-shop-project.git
cd sport-shop-project
npm ci --prefix sport-shop-app
```

Команда `npm ci` использует [package-lock.json](sport-shop-app/package-lock.json).
При запуске только в Docker шаг установки npm-пакетов на macOS можно пропустить.

### Переменные окружения

Для первого запуска создайте `.env` рядом с
[docker-compose.yml](docker-compose.yml). Укажите собственный пароль вместо
`REPLACE_WITH_LOCAL_PASSWORD`. Для уже настроенного проекта используйте
свой существующий `.env`.

```dotenv
POSTGRESDB_USER=sport-shop-app
POSTGRESDB_ROOT_PASSWORD=REPLACE_WITH_LOCAL_PASSWORD
POSTGRESDB_DATABASE=sport-shop-db
POSTGRESDB_LOCAL_PORT=5433
POSTGRESDB_DOCKER_PORT=5432
NODE_LOCAL_PORT=6868
NODE_DOCKER_PORT=8080
```

Docker Compose передаёт серверу параметры подключения к PostgreSQL. Файл
`.env` исключён из Git. В
[.env.sample](sport-shop-app/.env.sample) перечислены переменные для
подключения Node.js при запуске вне Docker.

### Сборка и запуск

Из корня проекта выполните команды.

```bash
docker compose up -d --build
docker compose ps
docker compose logs app
```

В списке контейнеров должны быть запущены `app` и `postgresdb`. PostgreSQL
доступен с macOS на порту `5433`.

## Использование

После запуска откройте [приложение](http://localhost:6868/) для проверки
доступности сервера. Для работы через браузер откройте
[Swagger UI](http://localhost:6868/api-docs/), выберите операцию, нажмите
*Try it out*, заполните параметры и нажмите *Execute*.

### Получение товаров

```bash
curl -fsS http://localhost:6868/api/goods
curl -fsS http://localhost:6868/api/goods/1
curl -fsS 'http://localhost:6868/api/goods/paged?page=1&size=10'
```

Во втором запросе `1` — пример существующего идентификатора товара.
Параметр `page` задаёт номер страницы, `size` — её размер. Значения по
умолчанию равны 1 и 10. Ответ содержит `totalItems`, `totalPages`,
`currentPage` и `items`. Например, на пустой базе первая страница имеет
такой вид.

```json
{
  "totalItems": 0,
  "totalPages": 0,
  "currentPage": 1,
  "items": []
}
```

### Создание товара

Получите доступные категории запросом `GET /api/goodsgroups`. На пустой
базе сначала создайте категорию через `POST /api/goodsgroups`. В примере
замените `id_category` на ID существующей группы, а `article` — на
свободный артикул.

```bash
curl -fsS -X POST http://localhost:6868/api/goods \
  -H 'Content-Type: application/json' \
  --data-binary @- <<'JSON'
{
  "name": "Футбольный мяч",
  "id_category": 3,
  "article": "SPORT-BALL-001",
  "brand": "Sportline"
}
JSON
```

При успешном создании API возвращает статус `201 Created` и объект товара.

## Вклад

Создайте ветку от `main`, внесите изменения и проверьте работу проекта.
Просмотрите `git status` и добавьте в коммит файлы, относящиеся к задаче.
После отправки своей ветки откройте Pull Request в `main` и кратко
опишите изменения и проверки.

```bash
git switch main
git switch -c docs/update-readme
git status
git add README.md
git commit -m "Update project documentation"
git push -u origin docs/update-readme
```

## Документация

- [Swagger UI](http://localhost:6868/api-docs/) описывает операции по 12 сущностям.
- [OpenAPI 3.0.0 в JSON](http://localhost:6868/api-docs/openapi.json) содержит пути, параметры, схемы и ответы.
- [Модели Sequelize](sport-shop-app/app/models/) содержат поля и связи.
- [Маршруты Express](sport-shop-app/app/routes/) определяют доступные операции.
- [Конфигурация Docker Compose](docker-compose.yml) описывает сервисы и порты.

## Лицензия

В [package.json](sport-shop-app/package.json) указано значение `ISC`.
Отдельный файл `LICENSE` в репозитории отсутствует.

## Контактная информация

Автор проекта — **Чечёткина Елизавета Сергеевна**, группа И-2-25.
[Профиль GitHub](https://github.com/lisachechiotkina)

## Благодарности

При разработке использованы открытые инструменты и их официальная
документация.

- [Node.js](https://nodejs.org/docs/latest-v22.x/api/) и [Express](https://expressjs.com/) для HTTP-сервера.
- [PostgreSQL](https://www.postgresql.org/docs/15/) и [Sequelize v6](https://sequelize.org/docs/v6/) для работы с базой.
- [Docker Compose](https://docs.docker.com/compose/) для запуска сервисов.
- [Swagger](https://swagger.io/docs/) для документации API.
- [Git](https://git-scm.com/docs) и [GitHub](https://docs.github.com/) для истории проекта и оформления Markdown.
