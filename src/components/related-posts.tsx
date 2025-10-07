"use client";

import { relatedPosts } from "@/lib/data";
import { PostCard } from "./post-card";
import { motion } from "framer-motion";

export function RelatedPosts() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section className="py-12 md:py-24">
      <div className="container max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">You might also like</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {relatedPosts.map((post, index) => (
            <PostCard key={index} {...post} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}