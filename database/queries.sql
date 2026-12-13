-- Assignment 7: queries for the catalogue
-- Results are in database/evidence/a7-query-results.md

-- 1. all categories
SELECT id, name, image FROM public.category ORDER BY id;

-- 2. all products
SELECT id, name, category_id, quantity, price FROM public.products ORDER BY id;

-- 3. products of one category, found by name
SELECT id, name, quantity, price
FROM public.products
WHERE category_id = (SELECT id FROM public.category WHERE name = 'Snacks')
ORDER BY id;

-- 4. search by part of the name, ignoring capitals
SELECT id, name, price FROM public.products
WHERE name ILIKE '%pen%'
ORDER BY id;

-- 5. under 100
SELECT id, name, price FROM public.products
WHERE price < 100
ORDER BY price ASC;

-- 6. cheapest first
SELECT id, name, price FROM public.products ORDER BY price ASC;

-- 7. product with its category name
SELECT p.name AS product, p.price, c.name AS category_name
FROM public.products AS p
JOIN public.category AS c ON p.category_id = c.id
ORDER BY c.name, p.price DESC;

-- 8. count per category. left join keeps empty categories
SELECT c.id, c.name, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- 9. change one image only
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400'
WHERE name = 'Black Gel Pen'
RETURNING id, name, image;

-- 10. check the other rows did not change
SELECT id, name, image FROM public.products WHERE category_id =
  (SELECT id FROM public.category WHERE name = 'Stationery')
ORDER BY id;
