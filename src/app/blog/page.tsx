import BlogClient from "./blog-client";
import { getBlogPosts } from "./utils";


export const metadata = {
  title: 'Blog',
  description: 'Read my blog.',
}

export default function Page() {
  const allPosts = getBlogPosts()
    .slice()
    .sort((a, b) => {
      const left = new Date(a.metadata.publishedAt).getTime();
      const right = new Date(b.metadata.publishedAt).getTime();
      return right - left;
    })
    .map(({ slug, metadata, topics }) => ({
      slug,
      metadata: {
        title: metadata.title,
        publishedAt: metadata.publishedAt,
        summary: metadata.summary,
      },
      topics,
    }));

  return <BlogClient posts={allPosts} />
}
