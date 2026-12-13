# A7 seed and query results

From my project `campusstore-harshita`, SQL Editor.
Scripts: `database/seed.sql` and `database/queries.sql`.

## After seeding

```text
categories | products
6          | 21
```

## Running seed.sql a second time

The categories block uses `ON CONFLICT (name) DO NOTHING` and the products block ends with
`WHERE NOT EXISTS (...)`, so nothing is inserted twice. I ran the whole file again:

```text
categories | products
6          | 21
```

Same counts, so no duplicate rows.

## Categories

```text
id | name
1  | Stationery
4  | Study Gear
5  | Snacks
6  | Bottles & Mugs
7  | Room Essentials
8  | Tech Add-ons
```

The ids are not 1 to 6, because ids 2 and 3 were used up by the failed A6 tests. This is why
the seed finds the category id with a join on the name.

## Count per category

```sql
SELECT c.id, c.name, COUNT(p.id) AS total_products
FROM public.category AS c
LEFT JOIN public.products AS p ON p.category_id = c.id
GROUP BY c.id, c.name ORDER BY c.id;
```

```text
id | name            | total_products
1  | Stationery      | 5
4  | Study Gear      | 3
5  | Snacks          | 3
6  | Bottles & Mugs  | 4
7  | Room Essentials | 3
8  | Tech Add-ons    | 3
```

Every category has at least 2 products and four of them have an odd number, which I need later
for the grid test. LEFT JOIN is used so a category with 0 products would still show, with 0.

## Products of one category

```text
id | name                | quantity  | price
11 | Choco Chip Cookies  | 150 g     | 60.00
12 | Salted Potato Chips | 60 g      | 30.00
13 | Chocolate Bar Combo | Pack of 4 | 120.00
```

## Search with ILIKE

```sql
SELECT id, name, price FROM public.products WHERE name ILIKE '%pen%';
```

```text
id | name                        | price
3  | Ball Pen Set (Blue + Black) | 50.00
6  | Black Gel Pen               | 20.00
```

ILIKE ignores capitals, so lowercase "pen" matched "Pen".

## Under 100, cheapest first

```text
id | name                        | price
15 | Packaged Drinking Water     | 20.00
6  | Black Gel Pen               | 20.00
12 | Salted Potato Chips         | 30.00
3  | Ball Pen Set (Blue + Black) | 50.00
11 | Choco Chip Cookies          | 60.00
4  | Spiral Notebook A5 Ruled    | 85.00
7  | Highlighter Set of 4        | 99.00
```

This works because price is numeric. As text, 100 would sort before 85.

## Join to category names (first 8 rows)

```text
product                 | price  | category_name
Steel Water Bottle      | 399.00 | Bottles & Mugs
Enamel Coffee Mug       | 199.00 | Bottles & Mugs
White Ceramic Mug       | 149.00 | Bottles & Mugs
Packaged Drinking Water |  20.00 | Bottles & Mugs
Reading Lamp            | 649.00 | Room Essentials
Desk Organiser          | 349.00 | Room Essentials
Soft Hostel Pillow      | 299.00 | Room Essentials
Chocolate Bar Combo     | 120.00 | Snacks
```

The products table only stores category_id. The join turns that number into the name.

## Update one image

```sql
UPDATE public.products
SET image = 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400'
WHERE name = 'Black Gel Pen'
RETURNING id, name, image;
```

```text
id | name          | image
6  | Black Gel Pen | https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400
```

One row came back, so one row changed. The rest of Stationery after the update:

```text
id | name                             | end of image url
3  | Ball Pen Set (Blue + Black)      | 336261022-680e295ce3fe?w=400  same
4  | Spiral Notebook A5 Ruled         | 346878377-a5be20888e57?w=400  same
5  | Craft Kit with Tape and Scissors | 860606245-08befc0ff44b?w=400  same
6  | Black Gel Pen                    | 281380349-632531db7ed4?w=400  changed
7  | Highlighter Set of 4             | 00x400/png?text=Highlighters  same
```

Without the WHERE this would have replaced all 21 images.

## Images

I requested all 23 image urls and every one answered HTTP 200. Three are temporary
placehold.co placeholders:

```text
Highlighter Set of 4   https://placehold.co/400x400/png?text=Highlighters
Desk Organiser         https://placehold.co/400x400/png?text=Desk+Organiser
USB-C Charging Cable   https://placehold.co/400x400/png?text=USB-C+Cable
```

Outside photo links can break later without anything changing in the database.

## Duplicates

Categories are protected by ON CONFLICT (name) DO NOTHING. Product names are not unique, so
seed.sql is a run once script. I checked the counts after seeding instead of running it again.
