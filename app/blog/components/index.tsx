import { Alert, Anchor, Box, Group, Stack, Text, Title } from "@mantine/core";
import { MaterialIcon } from "@/components/material-icon";
import { getPublishedPosts } from "@/lib/content";

export async function BlogIndex() {
  const posts = await getPublishedPosts();

  return (
    <Box component="main" className="editorial-page">
      <Group component="header" className="editorial-header" justify="space-between">
        <Anchor className="brand" href="/">آرکو</Anchor>
        <Anchor href="/">بازگشت به خانه</Anchor>
      </Group>
      <Box component="section" className="editorial-intro">
        <Text component="p" className="eyebrow">مجله آرکو / یادگیری و انتخاب</Text>
        <Title order={1}>هوشمندانه‌تر<br /><Text component="span">از ابزارها استفاده کنید.</Text></Title>
        <Text component="p">راهنماهای کوتاه و کاربردی برای انتخاب و استفاده از ابزارهای هوش مصنوعی.</Text>
      </Box>
      <Stack component="section" className="article-list" aria-label="مقاله‌های منتشرشده" gap={0}>
        {posts.length ? posts.map((post, index) => (
          <Group component="article" className="article-row" key={post.id} wrap="nowrap" align="start">
            <Text component="span" className="article-index">{String(index + 1).padStart(2, "0")}</Text>
            <Box>
              <Text component="p" className="article-date">{post.published_at ? new Date(post.published_at).toLocaleDateString("fa-IR") : "مجله آرکو"}</Text>
              <Title order={2}><Anchor href={`/blog/${post.slug}`}>{post.title}</Anchor></Title>
              <Text component="p">{post.excerpt}</Text>
            </Box>
            <Anchor className="article-arrow" href={`/blog/${post.slug}`} aria-label={`خواندن ${post.title}`}>
              <MaterialIcon name="north_east" />
            </Anchor>
          </Group>
        )) : <Alert className="empty-state" color="gray" icon={<MaterialIcon name="article" />}>مقاله‌ای منتشر نشده است. به‌زودی اینجا مطالب تازه می‌خوانید.</Alert>}
      </Stack>
      <Group component="footer" className="editorial-footer" justify="space-between">
        <Text>مجله آرکو</Text><Anchor href="/admin">ورود مدیر</Anchor>
      </Group>
    </Box>
  );
}
