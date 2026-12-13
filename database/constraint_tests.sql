-- Assignment 6: checking the constraints
-- Tests 2 to 5 are supposed to fail.

-- 1. id and created_at are made by the database
INSERT INTO public.category (name, image)
VALUES ('Constraint Test Category', 'https://placehold.co/300x300/png?text=Test')
RETURNING id, name, created_at;

-- 2. negative price
INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Negative Price Test', 1, '1 pc', -10, 'https://placehold.co/300x300/png?text=Bad');

-- 3. category that does not exist
INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Orphan Product Test', 999999, '1 pc', 50, 'https://placehold.co/300x300/png?text=Bad');

-- 4. missing image
INSERT INTO public.category (name) VALUES ('Missing Image Test');

-- 5. name that is already there
INSERT INTO public.category (name, image)
VALUES ('Constraint Test Category', 'https://placehold.co/300x300/png?text=Dup');

-- 6. a correct product works
INSERT INTO public.products (name, category_id, quantity, price, image)
VALUES ('Valid Test Product', 1, '1 pc', 25, 'https://placehold.co/300x300/png?text=Test')
RETURNING id, name, category_id, price, stock, is_available;

-- 7. cleanup. the first delete fails because the category still has a product
DELETE FROM public.category WHERE name = 'Constraint Test Category';
DELETE FROM public.products WHERE name = 'Valid Test Product';
DELETE FROM public.category WHERE name = 'Constraint Test Category';

-- 8. is RLS on
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category', 'products');
