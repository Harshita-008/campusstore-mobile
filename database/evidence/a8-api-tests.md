# A8 Data API tests

My project url and key are not written here. In the requests below they are
`{{SUPABASE_URL}}` and `{{SUPABASE_PUBLISHABLE_KEY}}`, the same variables I use in Postman.
The key I used is the publishable key, never the secret one.

## Privileges after permissions.sql

```text
role          | table            | read | insert | update | delete
anon          | public.category  | true | false  | false  | false
anon          | public.products  | true | false  | false  | false
authenticated | public.category  | true | false  | false  | false
authenticated | public.products  | true | false  | false  | false
```

## Policies

```text
table    | policy                            | roles               | cmd    | using
category | Anyone can read categories        | {anon,authenticated}| SELECT | true
products | Anyone can read available products| {anon,authenticated}| SELECT | (is_available = true)
```

RLS is true on both tables and there is no write policy.

## 1. GET all categories

```text
GET {{SUPABASE_URL}}/rest/v1/category?select=id,name&order=id
apikey: {{SUPABASE_PUBLISHABLE_KEY}}

HTTP 200
[{"id":1,"name":"Stationery"},
 {"id":4,"name":"Study Gear"},
 {"id":5,"name":"Snacks"},
 {"id":6,"name":"Bottles & Mugs"},
 {"id":7,"name":"Room Essentials"},
 {"id":8,"name":"Tech Add-ons"}]
```

## 2. GET all products

```text
GET {{SUPABASE_URL}}/rest/v1/products?select=*

HTTP 200, 21 rows
```

## 3. GET products of one category

```text
GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,price&category_id=eq.5&order=id

HTTP 200
[{"id":11,"name":"Choco Chip Cookies","price":60.00},
 {"id":12,"name":"Salted Potato Chips","price":30.00},
 {"id":13,"name":"Chocolate Bar Combo","price":120.00}]
```

5 is the real id of Snacks in my project.

## 4. GET products under 100, sorted by price

```text
GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,price&price=lt.100&order=price.asc

HTTP 200
[{"id":6,"name":"Black Gel Pen","price":20.00},
 {"id":15,"name":"Packaged Drinking Water","price":20.00},
 {"id":12,"name":"Salted Potato Chips","price":30.00},
 {"id":3,"name":"Ball Pen Set (Blue + Black)","price":50.00},
 {"id":11,"name":"Choco Chip Cookies","price":60.00},
 {"id":4,"name":"Spiral Notebook A5 Ruled","price":85.00},
 {"id":7,"name":"Highlighter Set of 4","price":99.00}]
```

## 5. No apikey header

```text
GET {{SUPABASE_URL}}/rest/v1/category?select=*     (no apikey)

HTTP 401
{"message":"No API key found in request",
 "hint":"No `apikey` request header or url param was found."}
```

## 6. Trying to change a price with the guest key

```text
PATCH {{SUPABASE_URL}}/rest/v1/products?id=eq.6
apikey: {{SUPABASE_PUBLISHABLE_KEY}}
Content-Type: application/json
{"price": 1}

HTTP 401
{"code":"42501",
 "message":"permission denied for table products",
 "hint":"Grant the required privileges to the current role with: GRANT UPDATE ON public.products TO anon;"}
```

Then I read the product again:

```text
GET {{SUPABASE_URL}}/rest/v1/products?select=id,name,price&id=eq.6
HTTP 200
[{"id":6,"name":"Black Gel Pen","price":20.00}]
```

Still 20.00, so nothing was written. 42501 is a grant error, it was stopped before RLS was
even looked at.

## 7. is_available test

I set `is_available = false` on id 7 (Highlighter Set of 4) with an UPDATE in the SQL Editor.

```text
GET products?select=id            HTTP 200, 20 rows   (was 21)
GET products?select=id,name&category_id=eq.1
[{"id":3,...},{"id":4,...},{"id":5,...},{"id":6,...}]   id 7 is gone
```

Then I set it back to true and the count went back to 21.
The row was always in the database, the policy just stopped it from being read.

## Exposure, grants and policies

Three different things, and all three have to be right:

- exposure: whether the table can be reached by the Data API at all
- grants: which operations the role may do on the table. anon has SELECT only
- policies: which rows that role may see. Categories, all of them. Products, only the
  available ones

A SELECT that works in the SQL Editor proves nothing about the client, because the SQL Editor
runs with a privileged role. That is why these tests use the publishable key over HTTPS.
