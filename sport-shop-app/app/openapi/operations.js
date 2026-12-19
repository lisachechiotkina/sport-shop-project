const { resources, resourceSchemas } = require("./schemas.js");

const schema = (name) => ({ $ref: `#/components/schemas/${name}` });
const response = (description, body) => ({
  description,
  content: { "application/json": { schema: body } }
});
const responseRef = (name) => ({ $ref: `#/components/responses/${name}` });
const input = (name) => ({
  required: true,
  content: { "application/json": { schema: schema(name) } }
});

const errors = {
  BadRequest: response("Некорректный параметр или данные запроса", schema("Message")),
  NotFound: response("Запись не найдена", schema("Message")),
  Conflict: response("Конфликт уникальности или внешнего ключа", schema("Message")),
  InternalError: response("Ошибка при выполнении операции", schema("Message")),
  ExpressError: {
    description: "Ошибка при выполнении SQL-запроса",
    content: { "text/html": { schema: { type: "string" } } }
  }
};

function keyParameter(name, description = "Идентификатор записи") {
  return {
    name, in: "path", required: true, description,
    schema: { type: "integer", format: "int32", minimum: 1, maximum: 2147483647 }
  };
}

function crudPaths() {
  const paths = {};
  for (const [slug, name, tag, model] of resources) {
    const root = `/api/${slug}`;
    const keys = model.primaryKeyAttributes;
    const record = `${root}/${keys.map((key) => `{${key}}`).join("/")}`;
    const collection = response("Массив записей", { type: "array", items: schema(name) });
    const updated = response("Запись после обновления", schema(name));
    const removed = response("Количество удалённых записей", schema("DeletionResult"));

    const operation = (summary, status, result, failure) => ({
      tags: [tag],
      summary,
      responses: {
        [status]: result,
        ...Object.fromEntries(failure.map(([code, error]) => [code, responseRef(error)])),
        500: responseRef("InternalError")
      }
    });
    const invalid = [400, "BadRequest"];
    const missing = [404, "NotFound"];
    const conflict = [409, "Conflict"];

    paths[root] = { delete: operation("Удалить все записи", 200, removed, [conflict]) };
    paths[record] = {
      parameters: keys.map((key) => keyParameter(key, keys.length === 1 ? undefined : `Часть составного ключа ${key}`)),
      put: {
        ...operation("Обновить запись по ключу", 200, updated, [invalid, missing, conflict]),
        requestBody: input(`${name}Update`)
      },
      delete: operation("Удалить запись по ключу", 200, removed, [invalid, missing, conflict])
    };
    // These three Goods operations are authored in goods.routes.js.
    if (name !== "Goods") {
      paths[root].get = operation("Получить список записей", 200, collection, []);
      paths[root].post = {
        ...operation("Создать запись", 201, response("Созданная запись", schema(name)), [invalid, conflict]),
        requestBody: input(`${name}Create`)
      };
      paths[record].get = operation("Получить запись по ключу", 200, response("Найденная запись", schema(name)), [invalid, missing]);
    }
    if (name === "GoodsGroup") {
      paths[root].get.parameters = [{
        name: "name", in: "query", required: false,
        description: "Часть названия группы. Поиск без учёта регистра.",
        schema: { type: "string" }
      }];
    }
  }
  return paths;
}

function customPaths() {
  const queries = [
    ["/api/goods/{id}/goodsgroupname", "Товары", "Получить название товарной группы", "GoodsGroupName", "Идентификатор товара", false],
    ["/api/goods/{id}/goodsgroup", "Товары", "Получить товарную группу товара", "GoodsGroup", "Идентификатор товара", false],
    ["/api/goods/by-category/{id}", "Товары", "Получить товары категории", "Goods", "Идентификатор категории", true],
    ["/api/goods/by-brand/{brand}", "Товары", "Получить товары бренда", "Goods", null, true],
    ["/api/price-lists/{id}/items", "Позиции прайс-листов", "Получить позиции прайс-листа", "PriceItem", "Идентификатор прайс-листа", true],
    ["/api/customers/{id}/orders", "Заказы", "Получить заказы клиента", "Order", "Идентификатор клиента", true],
    ["/api/orders/{id}/items", "Позиции заказов", "Получить состав заказа", "OrderItem", "Идентификатор заказа", true],
    ["/api/warehouses/{id}/stocks", "Остатки", "Получить остатки по складу", "Stock", "Идентификатор склада", true],
    ["/api/orders/{id}/events", "История заказов", "Получить историю статусов заказа", "OrderEvent", "Идентификатор заказа", true]
  ];
  return Object.fromEntries(queries.map(([path, tag, summary, name, keyDescription, list]) => [
    path,
    {
      get: {
        tags: [tag],
        summary,
        parameters: [keyDescription ? keyParameter("id", keyDescription) : {
          name: "brand", in: "path", required: true,
          description: "Полное название бренда без учёта регистра",
          schema: { type: "string", minLength: 1, maxLength: 100 }
        }],
        responses: {
          200: list
            ? response("Подходящие записи. Если совпадений нет, возвращается пустой массив.", { type: "array", items: schema(name) })
            : response("Данные товарной группы", schema(name)),
          400: responseRef("BadRequest"),
          ...(!list && { 404: responseRef("NotFound") }),
          500: responseRef("ExpressError")
        }
      }
    }
  ]));
}

module.exports = () => ({
  tags: [...resources.map(([, , name]) => ({ name })), { name: "Сервис" }],
  paths: {
    ...crudPaths(),
    ...customPaths(),
    "/": {
      get: {
        tags: ["Сервис"],
        summary: "Получить приветствие приложения",
        responses: { 200: response("Приветствие", schema("Message")) }
      }
    }
  },
  components: {
    schemas: {
      ...resourceSchemas(),
      Message: {
        type: "object", required: ["message"],
        properties: { message: { type: "string" } }
      },
      DeletionResult: {
        type: "object", required: ["deleted"],
        properties: { deleted: { type: "integer", minimum: 0 } }
      },
      GoodsGroupName: {
        type: "object", required: ["name"],
        properties: { name: { type: "string" } }
      }
    },
    responses: errors
  }
});
