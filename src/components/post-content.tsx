"use client";

import { postData } from "@/lib/data";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { motion } from "framer-motion";

export function PostContent() {
  const FADE_UP_ANIMATION_VARIANTS = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring" } },
  };

  const renderContent = (block: any) => {
    const commonMotionProps = {
      initial: "hidden",
      whileInView: "show",
      viewport: { once: true },
      variants: FADE_UP_ANIMATION_VARIANTS,
    };

    switch (block.type) {
      case "h2":
        return (
          <motion.h2 {...commonMotionProps} className="text-2xl md:text-3xl font-bold tracking-tight mt-12 mb-4">
            {block.text}
          </motion.h2>
        );
      case "paragraph":
        return (
          <motion.p {...commonMotionProps} className="text-lg text-neutral-700 leading-relaxed">
            {block.text}
          </motion.p>
        );
      case "blockquote":
        return (
          <motion.blockquote {...commonMotionProps} className="my-6 border-l-4 border-neutral-300 pl-4 italic text-xl text-neutral-600">
            <p>"{block.text}"</p>
            {block.author && <cite className="mt-2 block text-right text-base not-italic text-neutral-500">- {block.author}</cite>}
          </motion.blockquote>
        );
      default:
        return null;
    }
  };

  return (
    <article className="max-w-4xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <p className="text-primary font-semibold mb-2">{postData.category}</p>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
          {postData.title}
        </h1>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-sm text-neutral-500">
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={postData.author.avatarUrl} alt={postData.author.name} />
              <AvatarFallback>{postData.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{postData.author.name}</span>
          </div>
          <span className="hidden sm:inline">&bull;</span>
          <span>{postData.date}</span>
          <span className="hidden sm:inline">&bull;</span>
          <span>{postData.readTime}</span>
        </div>
      </div>

      <div className="relative w-full h-[300px] md:h-[500px] rounded-lg overflow-hidden mb-12">
        <Image
          src={postData.featuredImageUrl}
          alt={postData.title}
          fill
          style={{objectFit: "cover"}}
          className="bg-neutral-200"
        />
      </div>

      <div className="prose prose-lg max-w-none space-y-6">
        {postData.content.map((block, index) => (
          <div key={index}>{renderContent(block)}</div>
        ))}
      </div>
    </article>
  );
}