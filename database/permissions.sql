-- Assignment 8: make the catalogue read only for the client roles
-- Run after schema.sql and seed.sql.

-- take away everything first so nothing is left over
REVOKE ALL PRIVILEGES ON TABLE public.category, public.products
FROM PUBLIC, anon, authenticated;

-- give back only read
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON TABLE public.category, public.products TO anon, authenticated;

-- RLS is already on from schema.sql. these policies say which rows can be read.
CREATE POLICY "Anyone can read categories"
ON public.category FOR SELECT TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can read available products"
ON public.products FOR SELECT TO anon, authenticated
USING (is_available = true);

-- no insert, update or delete policy on purpose

-- checks

SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename IN ('category','products');

SELECT tablename, policyname, roles, cmd, qual
FROM pg_policies
WHERE schemaname = 'public' AND tablename IN ('category','products');

SELECT role_name, table_name,
  has_table_privilege(role_name, table_name, 'SELECT') AS can_read,
  has_table_privilege(role_name, table_name, 'INSERT') AS can_insert,
  has_table_privilege(role_name, table_name, 'UPDATE') AS can_update,
  has_table_privilege(role_name, table_name, 'DELETE') AS can_delete
FROM (VALUES ('anon'), ('authenticated')) AS r(role_name)
CROSS JOIN (VALUES ('public.category'), ('public.products')) AS t(table_name);
