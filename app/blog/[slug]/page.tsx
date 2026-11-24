import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import "katex/dist/katex.min.css";
import { mdxOptions } from "@/lib/mdx";
import NotFound from "@/app/not-found";
import { Column } from "@/components/Column";
import { tufteComponents } from "@/components/Tufte";
import { pageMetadata, articleJsonLd, serializeJsonLd } from "@/lib/metadata";
import { BackLink } from "@/components/BackLink";
import { formatDateLong, getAllPosts, getPost } from "@/lib/posts";
import { site } from "@/site.config";

export const dynamicParams = false;

// Next.js `output: "export"` rejects an empty `generateStaticParams()` array.
const EMPTY_SLUG = "404";

export function generateStaticParams() {
  const posts = getAllPosts();
  if (posts.length === 0) return [{ slug: EMPTY_SLUG }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return {
      title: "Not found",
      robots: { index: false, follow: false },
    };
  }

  const metadata = pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    post,
  });
  if (post.external) {
    return {
      ...metadata,
      alternates: { ...metadata.alternates, canonical: post.external },
      robots: { index: false, follow: true },
    };
  }
  return metadata;
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    if (slug === EMPTY_SLUG && getAllPosts().length === 0) {
      return <NotFound />;
    }
    notFound();
  }
  // A static host cannot issue a server redirect. Preserve direct visits to
  // link-only entries with an explicit source link.
  if (post.external) {
    return (
      <Column>
        <BackLink href="/blog" label="Blog" />
        <article className="prose">
          <h1 className="mb-4 text-[18px] font-medium">{post.title}</h1>
          {post.description && <p>{post.description}</p>}
          <p><a href={post.external}>Read at the original source &rarr;</a></p>
        </article>
      </Column>
    );
  }

  return (
    <main id="main-content" className="tufte-shell">
      <BackLink href="/blog" label="Blog" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd(post)) }} />
      <article className="tufte-post">
        <header className="tufte-header">
          <h1 className="tufte-title">{post.title}</h1>
          <p className="tufte-byline">
            <span>By <a href={site.url}>{site.name}</a></span>
            <span aria-hidden="true"> &middot; </span>
            <time dateTime={post.date}>{formatDateLong(post.date)}</time>
            {post.updated && (
              <>
                <span aria-hidden="true"> &middot; </span>
                Updated <time dateTime={post.updated}>{formatDateLong(post.updated)}</time>
              </>
            )}
            {post.draft && <span className="tufte-draft-badge">Draft</span>}
          </p>
        </header>

        <div className="tufte-body">
          <MDXRemote
            source={post.content}
            options={mdxOptions}
            components={tufteComponents}
          />
        </div>
      </article>
    </main>
  );
}
