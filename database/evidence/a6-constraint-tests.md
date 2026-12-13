# A6 constraint tests

Project: my own Supabase project `campusstore-harshita`, region ap-south-1.
Script: `database/constraint_tests.sql`. Tests 2 to 5 are supposed to fail.

## 1. id and created_at come from the database

```sql
INSERT INTO public.category (name, image)
VALUES ('Constraint Test Category', 'https://placehold.co/300x300/png?text=Test')
RETURNING id, name, created_at;
```

```text
id | name                     | created_at
1  | Constraint Test Category | 2026-12-12 18:08:23.918931+00
```

## 2. negative price

```text
ERROR: 23514: new row for relation "products" violates check constraint "products_price_check"
DETAIL: Failing row contains (1, Negative Price Test, 1, 1 pc, -10.00, ...).
```

## 3. category that does not exist

```text
ERROR: 23503: insert or update on table "products" violates foreign key constraint
       "products_category_id_fkey"
DETAIL: Key (category_id)=(999999) is not present in table "category".
```

## 4. missing image

```text
ERROR: 23502: null value in column "image" of relation "category" violates not-null constraint
```

## 5. name already used

```text
ERROR: 23505: duplicate key value violates unique constraint "category_name_key"
DETAIL: Key (name)=(Constraint Test Category) already exists.
```

## 6. a correct product

```text
id | name               | category_id | price | stock | is_available
3  | Valid Test Product | 1           | 25.00 | 0     | true
```

stock and is_available came from the defaults.

## 7. constraints on the tables

```sql
SELECT conname, pg_get_constraintdef(oid) FROM pg_constraint
WHERE conrelid IN ('public.products'::regclass, 'public.category'::regclass);
```

```text
category_name_key          UNIQUE (name)
category_pkey              PRIMARY KEY (id)
products_pkey              PRIMARY KEY (id)
products_category_id_fkey  FOREIGN KEY (category_id) REFERENCES category(id)
                             ON UPDATE CASCADE ON DELETE RESTRICT
products_price_check       CHECK ((price >= (0)::numeric))
products_stock_check       CHECK ((stock >= 0))
```

ON DELETE RESTRICT is the part that stops a category with products from being deleted.

## 8. RLS

```text
category | true
products | true
```

Both tables have RLS on and there is no write policy.

## Note

The failed inserts used up ids 2 and 3, because the identity counter does not go back. So my
real categories do not start at 1. The seed file looks category ids up by name for this reason.
