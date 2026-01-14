-- Borra las tablas si existen para asegurar un entorno limpio.
DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS customers;

-- Creación de la tabla de Categorías
CREATE TABLE categories (
    category_id SERIAL PRIMARY KEY,
    category_name VARCHAR(255) NOT NULL,
    description TEXT
);

-- Creación de la tabla de Productos
CREATE TABLE products (
    product_id SERIAL PRIMARY KEY,
    product_name VARCHAR(255) NOT NULL,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,
    stock INT NOT NULL,
    category_id INT REFERENCES categories(category_id)
);

-- Creación de la tabla de Clientes
CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    address TEXT,
    city VARCHAR(100),
    country VARCHAR(100)
);

-- Creación de la tabla de Pedidos
CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES customers(customer_id),
    order_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(50) NOT NULL
);

-- Creación de la tabla de Detalles del Pedido
CREATE TABLE order_items (
    order_item_id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(order_id),
    product_id INT REFERENCES products(product_id),
    quantity INT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL
);

-- Inserción de datos de ejemplo

-- Poblar la tabla de Categorías
INSERT INTO categories (category_name, description) VALUES
('Electrónicos', 'Dispositivos y gadgets electrónicos de última generación.'),
('Libros', 'Amplia selección de libros, desde bestsellers hasta textos académicos.'),
('Ropa', 'Moda para hombres, mujeres y niños.'),
('Hogar y Cocina', 'Artículos para decorar y equipar tu hogar.'),
('Deportes', 'Equipamiento, ropa y accesorios para todo tipo de deportes.');

-- Poblar la tabla de Productos con datos masivos
INSERT INTO products (product_name, description, price, stock, category_id)
SELECT
    'Producto ' || id,
    'Descripción detallada del producto ' || id,
    (random() * 490 + 10)::numeric(10,2),
    (random() * 500)::int,
    (random() * 4 + 1)::int
FROM generate_series(1, 1000) as id;

-- Poblar la tabla de Clientes con datos masivos
INSERT INTO customers (first_name, last_name, email, phone, address, city, country)
SELECT
    'Nombre' || id,
    'Apellido' || id,
    'cliente' || id || '@correo.com',
    '555-01' || LPAD((id % 100)::text, 2, '0'),
    'Calle Falsa 123, Depto ' || id,
    'Ciudad ' || (id % 50 + 1),
    'País ' || (id % 20 + 1)
FROM generate_series(1, 2000) as id;

-- Poblar la tabla de Pedidos con datos masivos
INSERT INTO orders (customer_id, order_date, status)
SELECT
    (random() * 1999 + 1)::int,
    NOW() - (random() * 1095 || ' days')::interval,
    CASE (random() * 2)::int
        WHEN 0 THEN 'completado'
        WHEN 1 THEN 'enviado'
        ELSE 'pendiente'
    END
FROM generate_series(1, 10000);

-- Poblar la tabla de Detalles del Pedido con datos masivos
INSERT INTO order_items (order_id, product_id, quantity, unit_price)
SELECT
    o.order_id,
    p.product_id,
    (random() * 4 + 1)::int,
    p.price
FROM
    orders o,
    LATERAL (
        SELECT product_id, price
        FROM products
        ORDER BY random()
        LIMIT (random() * 4 + 1)::int
    ) p;