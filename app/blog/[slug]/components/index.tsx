import { notFound } from "next/navigation";
import { Anchor, Box, Container, Group, Stack, Text, Title } from "@mantine/core";
import { MaterialIcon } from "@/components/material-icon";
import { getPublishedPost } from "@/lib/content";

type ArticleContentProps = {
  slug: string;
};

export async function ArticleContent({ slug }: ArticleContentProps) {
  const post = await getPublishedPost(slug);
  if (!post) notFound();

  return (
    <Box component="main" className="editorial-page">
      <Group component="header" className="editorial-header" justify="space-between">
        <Anchor className="brand" href="/">آرکو</Anchor>
        <Anchor href="/blog">همه مقاله‌ها</Anchor>
      </Group>
      <Container component="article" className="article-content" size="md">
        <Anchor className="back-link" href="/blog"><MaterialIcon name="arrow_back" /> بازگشت به مجله</Anchor>
        <Text component="p" className="eyebrow">مجله آرکو{post.published_at ? ` / ${new Date(post.published_at).toLocaleDateString("fa-IR")}` : ""}</Text>
        <Title order={1}>{post.title}</Title>
        <Text component="p" className="article-lead">{post.excerpt}</Text>
        <Stack className="article-body" gap={0}>{post.body.split(/\n\s*\n/).map((paragraph, index) => <Text component="p" key={index}>{paragraph}</Text>)}</Stack>
      </Container>
      <Group component="footer" className="editorial-footer" justify="space-between">
        <Text>مجله آرکو</Text><Anchor href="/">صفحه اصلی</Anchor>
      </Group>
    </Box>
  );
}
