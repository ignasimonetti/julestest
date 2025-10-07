import { AuthorCard } from "@/components/author-card";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { NewsletterForm } from "@/components/newsletter-form";
import { PostContent } from "@/components/post-content";
import { RelatedPosts } from "@/components/related-posts";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <PostContent />
        <AuthorCard />
        <RelatedPosts />
      </main>
      <NewsletterForm />
      <Footer />
    </div>
  );
}