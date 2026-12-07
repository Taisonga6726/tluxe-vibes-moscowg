-- Run through the read-only database query tool. Any failed rule raises division by zero.
WITH checks AS (
  SELECT 'orders inaccessible' AS rule, NOT EXISTS (
    SELECT 1 FROM unnest(ARRAY['anon','authenticated']) role_name
    CROSS JOIN unnest(ARRAY['SELECT','INSERT','UPDATE','DELETE']) privilege_name
    WHERE has_table_privilege(role_name, 'public.orders', privilege_name)
  ) AS passed
  UNION ALL SELECT 'services and cases read-only', NOT EXISTS (
    SELECT 1 FROM unnest(ARRAY['anon','authenticated']) role_name
    CROSS JOIN unnest(ARRAY['public.services','public.cases']) table_name
    CROSS JOIN unnest(ARRAY['INSERT','UPDATE','DELETE']) privilege_name
    WHERE has_table_privilege(role_name, table_name, privilege_name)
  )
  UNION ALL SELECT 'public content readable', NOT EXISTS (
    SELECT 1 FROM unnest(ARRAY['anon','authenticated']) role_name
    CROSS JOIN unnest(ARRAY['public.services','public.cases']) table_name
    WHERE NOT has_table_privilege(role_name, table_name, 'SELECT')
  )
  UNION ALL SELECT 'active services only', EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='services'
    AND cmd='SELECT' AND qual='(is_active = true)' AND roles=ARRAY['anon','authenticated']::name[]
  )
  UNION ALL SELECT 'published cases only', EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='cases'
    AND cmd='SELECT' AND qual='is_published' AND roles=ARRAY['anon','authenticated']::name[]
  ) AND NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='cases' AND qual='true'
  )
  UNION ALL SELECT 'no browser media writes', NOT EXISTS (
    SELECT 1 FROM pg_policies WHERE schemaname='storage' AND tablename='objects' AND cmd <> 'SELECT'
  )
)
SELECT rule, 1 / passed::integer AS assertion FROM checks;