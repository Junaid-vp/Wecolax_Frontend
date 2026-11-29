import { getPostBySlug, getPostSlugs } from "@/lib/mdx";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_NAME, TEAM_MEMBERS } from "@/lib/constants";
import { Navbar } from "@/components/navbar";
import Image from "next/image";

export async function generateStaticParams() {
  const slugs = getPostSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ""),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: `${post.meta.title} | ${SITE_NAME} Blog`,
    description: post.meta.description,
    openGraph: {
      title: post.meta.title,
      description: post.meta.description,
      type: "article",
      publishedTime: post.meta.date,
      authors: [post.meta.author],
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const authorMember = TEAM_MEMBERS.find((m) => m.name === post.meta.author);

  return (
    <>
      <Navbar />
      <article className="pt-32 pb-24 min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-5">
        <Link 
          href="/blog" 
          className="inline-flex items-center text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to all articles
        </Link>
        
        <header className="mb-14">
          <time className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-4 block">
            {new Date(post.meta.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
          </time>
          <h1 className="font-heading font-800 text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground mb-6">
            {post.meta.title}
          </h1>
          <div className="flex items-center gap-3">
            {authorMember ? (
              <div className="w-10 h-10 rounded-full overflow-hidden relative bg-muted border border-border/50">
                <img 
                  src={authorMember.image} 
                  alt={authorMember.name}
                  className={`w-full h-full object-cover ${authorMember.imageClass || ""}`}
                />
              </div>
            ) : (
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-foreground">
                {post.meta.author.charAt(0)}
              </div>
            )}
            <div>
              <div className="font-semibold text-sm">{post.meta.author}</div>
              <div className="text-xs text-muted-foreground">WeColax</div>
            </div>
          </div>
        </header>



        {/* Prose automatically styles markdown HTML */}
        <div className="prose prose-lg dark:prose-invert prose-headings:font-heading prose-headings:font-700 max-w-none">
          <MDXRemote source={post.content} />
        </div>
      </div>
    </article>
    </>
  );
}
