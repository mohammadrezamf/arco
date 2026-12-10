import {
  Alert,
  Anchor,
  Box,
  Button,
  Checkbox,
  Container,
  Group,
  List,
  NumberInput,
  PasswordInput,
  Paper,
  Stack,
  Table,
  Text,
  TextInput,
  Textarea,
  Title,
} from "@mantine/core";
import { signIn, signOut, createProduct, createPost, updateProductPrice } from "@/app/actions/admin";
import { getAdminContext } from "@/lib/auth/admin";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { MaterialIcon } from "@/components/material-icon";

export type AdminDashboardProps = {
  searchParams: Promise<{ error?: string; saved?: string }>;
};

const errorMessages: Record<string, string> = {
  setup: "ابتدا تنظیمات Supabase را در فایل محیطی وارد کنید.",
  credentials: "ایمیل یا گذرواژه درست نیست.",
  unauthorized: "این حساب دسترسی مدیریت ندارد.",
  product: "ذخیره محصول انجام نشد؛ اطلاعات و یکتابودن نشانی را بررسی کنید.",
  post: "ذخیره نوشته انجام نشد؛ اطلاعات و یکتابودن نشانی را بررسی کنید.",
};

export async function AdminDashboard({ searchParams }: AdminDashboardProps) {
  const [{ supabase, user }, query] = await Promise.all([
    getAdminContext(),
    searchParams,
  ]);
  const configured = isSupabaseConfigured();

  if (!user || !supabase) {
    return (
      <Box component="main" className="admin-page">
        <Stack className="admin-login" gap="md">
          <Anchor className="brand" href="/">آرکو</Anchor>
          <Text component="p" className="eyebrow">پنل مدیریت</Text>
          <Title order={1}>ورود مدیر</Title>
          {!configured && <Alert color="yellow" icon={<MaterialIcon name="info" />}>برای فعال‌شدن ورود، متغیرهای Supabase را تنظیم کنید.</Alert>}
          {query.error && <Alert color="red" icon={<MaterialIcon name="error_outline" />}>{errorMessages[query.error] ?? "ورود انجام نشد."}</Alert>}
          <Box component="form" action={signIn} className="admin-form">
            <TextInput label="ایمیل" name="email" type="email" autoComplete="username" required />
            <PasswordInput label="گذرواژه" name="password" autoComplete="current-password" required />
            <Button className="button-primary" type="submit" leftSection={<MaterialIcon name="login" />}>ورود به پنل</Button>
          </Box>
          <Anchor className="back-link" href="/">بازگشت به سایت</Anchor>
        </Stack>
      </Box>
    );
  }

  const [{ data: products }, { data: posts }] = await Promise.all([
    supabase.from("products").select("id, name, price_toman, is_published").order("created_at", { ascending: false }),
    supabase.from("posts").select("id, title, slug, is_published").order("created_at", { ascending: false }),
  ]);

  return (
    <Box component="main" className="admin-page">
      <Group component="header" className="admin-header" justify="space-between">
        <Anchor className="brand" href="/">آرکو</Anchor>
        <Group>
          <Text className="admin-email" dir="ltr">{user.email}</Text>
          <Box component="form" action={signOut}><Button variant="default" leftSection={<MaterialIcon name="logout" />}>خروج</Button></Box>
        </Group>
      </Group>
      <Container className="admin-content" size="lg">
        <Group className="admin-title" justify="space-between">
          <Stack gap={4}><Text component="p" className="eyebrow">مدیریت محتوا</Text><Title order={1}>داشبورد</Title></Stack>
          <Anchor href="/blog">مشاهده مجله <MaterialIcon name="north_east" /></Anchor>
        </Group>
        {query.error && <Alert color="red" icon={<MaterialIcon name="error_outline" />}>{errorMessages[query.error] ?? "عملیات انجام نشد."}</Alert>}
        {query.saved && <Alert color="green" icon={<MaterialIcon name="check_circle" />}>تغییرات با موفقیت ذخیره شد.</Alert>}

        <Paper component="section" className="admin-section">
          <Group className="admin-section-heading"><Title order={2}>محصولات</Title><Text>{products?.length ?? 0} مورد</Text></Group>
          <Box component="form" action={createProduct} className="admin-form form-grid">
            <TextInput label="نام محصول" name="name" required />
            <TextInput label="نشانی انگلیسی" name="slug" placeholder="gemini-pro" pattern="[a-z0-9]+(-[a-z0-9]+)*" required dir="ltr" />
            <TextInput label="دسته‌بندی" name="category" placeholder="Gemini" required />
            <NumberInput label="قیمت (تومان)" name="price_toman" min={0} allowDecimal={false} required dir="ltr" />
            <TextInput className="field-wide" label="توضیح کوتاه" name="description" required />
            <Checkbox name="is_published" label="انتشار در سایت" />
            <Button className="button-primary" type="submit" leftSection={<MaterialIcon name="add_circle" />}>افزودن محصول</Button>
          </Box>
          <Table.ScrollContainer minWidth={600} className="admin-table-wrap">
            <Table className="admin-table" highlightOnHover>
              <Table.Thead><Table.Tr><Table.Th>محصول</Table.Th><Table.Th>وضعیت</Table.Th><Table.Th>قیمت (تومان)</Table.Th><Table.Th>عملیات</Table.Th></Table.Tr></Table.Thead>
              <Table.Tbody>{products?.map((product) => (
                <Table.Tr key={product.id}>
                  <Table.Td>{product.name}</Table.Td>
                  <Table.Td>{product.is_published ? "منتشرشده" : "پیش‌نویس"}</Table.Td>
                  <Table.Td colSpan={2}>
                    <Box component="form" action={updateProductPrice} className="price-form">
                      <input type="hidden" name="id" value={product.id} />
                      <NumberInput name="price_toman" min={0} allowDecimal={false} defaultValue={product.price_toman} dir="ltr" />
                      <Button type="submit" variant="light" leftSection={<MaterialIcon name="save" />}>به‌روزرسانی</Button>
                    </Box>
                  </Table.Td>
                </Table.Tr>
              ))}</Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        </Paper>

        <Paper component="section" className="admin-section">
          <Group className="admin-section-heading"><Title order={2}>نوشته‌های مجله</Title><Text>{posts?.length ?? 0} مورد</Text></Group>
          <Box component="form" action={createPost} className="admin-form form-grid">
            <TextInput label="عنوان" name="title" required />
            <TextInput label="نشانی انگلیسی" name="slug" placeholder="choosing-an-ai-assistant" pattern="[a-z0-9]+(-[a-z0-9]+)*" required dir="ltr" />
            <TextInput className="field-wide" label="خلاصه" name="excerpt" required />
            <Textarea className="field-wide" label="متن مقاله" name="body" minRows={7} required />
            <TextInput label="عنوان سئو" name="seo_title" maxLength={70} required />
            <Textarea label="توضیحات سئو" name="seo_description" minRows={3} maxLength={170} required />
            <Checkbox name="is_published" label="انتشار فوری" />
            <Button className="button-primary" type="submit" leftSection={<MaterialIcon name="publish" />}>ذخیره نوشته</Button>
          </Box>
          <List className="post-list" listStyleType="none">
            {posts?.map((post) => <List.Item key={post.id}><Group justify="space-between" wrap="wrap"><Text>{post.title}</Text><Text c="dimmed">{post.is_published ? "منتشرشده" : "پیش‌نویس"}</Text><Text component="code" dir="ltr">/blog/{post.slug}</Text></Group></List.Item>)}
          </List>
        </Paper>
      </Container>
    </Box>
  );
}
