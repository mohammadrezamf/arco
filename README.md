# آرکو

Minimal Persian RTL site for AI account setup and sales, with a Supabase-backed product catalog, admin area, and SEO-ready blog. Orders are handled by phone; there is no payment gateway.

## Structure

- `app/` contains the home, admin, blog, and API routes.
- `app/actions/` contains server-only admin mutations.
- `lib/` contains Supabase access, authorization, and content queries.
- `components/` contains reusable interface components.
- `supabase/schema.sql` defines the tables and row-level security policies.

## Supabase setup

1. Create a Supabase project and open its SQL Editor.
2. Run [`supabase/schema.sql`](supabase/schema.sql).
3. In Authentication, create an email/password user for the site administrator.
4. Add that user's UUID to the admin allowlist in the SQL Editor:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'admin@example.com';
   ```

5. Copy `.env.example` to `.env.local` and set the project URL and publishable/anon key from Project Settings → API Keys. Never put a service-role key in a `NEXT_PUBLIC_` variable.
6. Start the app with `npm run dev`. The protected dashboard is at `/admin`.

Products and posts are private until published. Database row-level security allows public reads only for published records and reserves writes for users explicitly listed in `admin_users`.

## Development

```bash
npm run dev
npm run lint
npm run build
```
