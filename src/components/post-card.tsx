"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface PostCardProps {
  title: string;
  category: string;
  readTime: string;
}

export function PostCard({ title, category, readTime }: PostCardProps) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div variants={cardVariants} className="w-full h-full">
      <Link href="#" className="block p-6 border rounded-lg h-full hover:bg-muted transition-all duration-300 hover:shadow-lg hover:scale-105 group" prefetch={false}>
        <span className="text-sm font-semibold text-primary">{category}</span>
        <h3 className="mt-2 text-xl font-bold group-hover:underline">{title}</h3>
        <p className="mt-4 text-sm text-muted-foreground">{readTime}</p>
      </Link>
    </motion.div>
  );
}