import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ArrowRight, BookOpen, ArrowLeft } from "lucide-react";
import { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Blog | WeColax",
  description: "Insights and resources for content creators and brands on WeColax.",
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-12 min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-5">
        <Link 
          href="/" 
          className="inline-flex items-center text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to home
        </Link>

        <ScrollReveal variant="up">
          <h1 className="font-heading font-800 text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground mb-3">
            Insights & <br /> <span className="text-muted-foreground">Resources</span>
          </h1>
          <p className="text-base text-muted-foreground mb-8 max-w-2xl">
            Everything you need to know about the creator economy, scaling your brand, and succeeding on WeColax.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <ScrollReveal variant="up" delay={i * 100} key={post.meta.slug}>
              <Link 
                href={`/blog/${post.meta.slug}`}
                className="flex flex-col group rounded-2xl border border-border bg-card overflow-hidden h-full transition-all hover:border-foreground/20 hover:shadow-lg"
              >
                {post.meta.coverImage && (
                  <div className="w-full aspect-[2/1] overflow-hidden bg-muted border-b border-border/50">
                    <img 
                      src={post.meta.coverImage} 
                      alt={post.meta.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-col flex-1 justify-between p-5">
                  <div>
                    <time className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">
                      {new Date(post.meta.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                    </time>
                    <h2 className="font-heading font-700 text-lg md:text-xl mb-2 group-hover:text-foreground transition-colors">
                      {post.meta.title}
                    </h2>
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                      {post.meta.description}
                    </p>
                  </div>
                  <div className="flex items-center text-sm font-semibold text-foreground mt-2">
                    Read article
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
          
          {/* Coming Soon Placeholder Card */}
          <ScrollReveal variant="up" delay={posts.length * 100}>
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-muted/20 p-5 h-full min-h-[200px] text-center group">
              <div className="w-12 h-12 rounded-full bg-muted/50 flex items-center justify-center mb-3 transition-transform group-hover:scale-110 group-hover:bg-primary/10">
                <BookOpen className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-heading font-700 text-base md:text-lg text-foreground/80 mb-1">
                More articles coming soon
              </h3>
              <p className="text-xs text-muted-foreground max-w-[250px]">
                We're currently writing more guides on how to scale your brand and succeed as a creator.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
    </>
  );
}
