-- Учебная база интернет-магазина
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), order_date TEXT);
CREATE TABLE order_items (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), qty INTEGER);
INSERT INTO customers VALUES (1,'Анна','Москва'),(2,'Борис','Казань'),(3,'Вера','Москва'),(4,'Глеб','Сочи'),(5,'Дарья','Казань');
INSERT INTO products VALUES (1,'Клавиатура',3500),(2,'Мышь',1500),(3,'Монитор',18000),(4,'Наушники',6000);
INSERT INTO orders VALUES (1,1,'2026-01-10'),(2,1,'2026-02-03'),(3,2,'2026-02-15'),(4,3,'2026-03-01'),(5,5,'2026-03-20');
INSERT INTO order_items VALUES (1,1,1),(1,2,1),(2,3,1),(3,4,2),(4,2,3),(5,1,1),(5,4,1);

-- Выручка по городам
SELECT c.city, SUM(oi.qty * p.price) AS revenue
FROM customers c
JOIN orders o ON o.customer_id = c.id
JOIN order_items oi ON oi.order_id = o.id
JOIN products p ON p.id = oi.product_id
GROUP BY c.city
ORDER BY revenue DESC;

-- Клиенты без заказов
SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;

-- Товары дороже средней цены
SELECT name, price
FROM products
WHERE price > (SELECT AVG(price) FROM products);
