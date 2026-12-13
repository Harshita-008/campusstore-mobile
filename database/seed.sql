-- Assignment 7: seed data for the catalogue
-- Safe to run again. Both inserts skip rows that are already there.

-- categories
INSERT INTO public.category (name, image)
VALUES
 ('Stationery',      'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400'),
 ('Study Gear',      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'),
 ('Snacks',          'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400'),
 ('Bottles & Mugs',  'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400'),
 ('Room Essentials', 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400'),
 ('Tech Add-ons',    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400')
ON CONFLICT (name) DO NOTHING;

SELECT id, name FROM public.category ORDER BY id;

-- products. the join finds the real category id from the name
INSERT INTO public.products (name, category_id, quantity, price, image, stock)
SELECT v.name, c.id, v.quantity, v.price, v.image, v.stock
FROM (VALUES
 ('Stationery','Ball Pen Set (Blue + Black)','Pack of 5',50,'https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=400',40),
 ('Stationery','Spiral Notebook A5 Ruled','160 pages',85,'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400',60),
 ('Stationery','Craft Kit with Tape and Scissors','1 kit',149,'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=400',15),
 ('Stationery','Black Gel Pen','1 pc',20,'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',120),
 ('Stationery','Highlighter Set of 4','Pack of 4',99,'https://placehold.co/400x400/png?text=Highlighters',35),
 ('Study Gear','Laptop Backpack','20 L',899,'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',12),
 ('Study Gear','Canvas Tote Bag','1 pc',249,'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400',25),
 ('Study Gear','Weekend Trip Backpack','30 L',1199,'https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=400',8),
 ('Snacks','Choco Chip Cookies','150 g',60,'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',80),
 ('Snacks','Salted Potato Chips','60 g',30,'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400',150),
 ('Snacks','Chocolate Bar Combo','Pack of 4',120,'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400',45),
 ('Bottles & Mugs','Steel Water Bottle','750 ml',399,'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400',30),
 ('Bottles & Mugs','Packaged Drinking Water','1 L',20,'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400',200),
 ('Bottles & Mugs','White Ceramic Mug','350 ml',149,'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',40),
 ('Bottles & Mugs','Enamel Coffee Mug','300 ml',199,'https://images.unsplash.com/photo-1572119865084-43c285814d63?w=400',22),
 ('Room Essentials','Reading Lamp','1 pc',649,'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',18),
 ('Room Essentials','Soft Hostel Pillow','1 pc',299,'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400',26),
 ('Room Essentials','Wooden Desk Organiser','1 pc',329,'https://placehold.co/400x400/png?text=Desk+Organiser',14),
 ('Tech Add-ons','Wired Headphones','1 pc',499,'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',20),
 ('Tech Add-ons','Compact Keyboard','1 pc',799,'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',10),
 ('Tech Add-ons','USB-C Charging Cable','1 m',249,'https://placehold.co/400x400/png?text=USB-C+Cable',55)
) AS v(category_name, name, quantity, price, image, stock)
JOIN public.category AS c ON c.name = v.category_name
-- skips a product whose name is already in the table, so a second run adds nothing
WHERE NOT EXISTS (
  SELECT 1 FROM public.products AS p WHERE p.name = v.name
);

-- should be 6 and 21
SELECT (SELECT COUNT(*) FROM public.category) AS categories,
       (SELECT COUNT(*) FROM public.products) AS products;

-- the 3 placehold.co links are temporary, I had no real photo for those items
