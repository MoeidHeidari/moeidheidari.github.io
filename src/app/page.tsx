import { Badges } from "./badges";
import { Latests } from "./Latests";
import { getBlogPosts } from "./blog/utils";
import Link from "next/link";

export default function Page() {
  const posts = getBlogPosts().map(({ slug, metadata, topics }) => ({
    slug,
    metadata: {
      title: metadata.title,
      publishedAt: metadata.publishedAt,
      summary: metadata.summary,
    },
    topics,
  }));

  return (
    <section>
      <div className="hero">
        <div>
          <h1 className="hero-title">Moeid Heidari</h1>
          <p className="hero-lede">Engineering reliable systems. Making complexity manageable.</p>
          <p className="hero-description">
            I&apos;m a platform engineer focused on cloud-native infrastructure,
            distributed systems, and the foundations that help teams build and use AI
            responsibly. I believe the best engineering makes complex things simpler,
            more reliable, and more useful. I share what I learn through open source,
            writing, and mentorship.
          </p>
          <div className="hero-actions">
            <Link href="/blog" className="hero-action hero-action-primary">Explore my writing <span aria-hidden="true">&nbsp;↗</span></Link>
            <Link href="/opensource" className="hero-action">Open source <span aria-hidden="true">&nbsp;→</span></Link>
          </div>
        </div>
      </div>
      <Badges />
      <Latests posts={posts} pageSize={6} />
    </section>
  );
}
