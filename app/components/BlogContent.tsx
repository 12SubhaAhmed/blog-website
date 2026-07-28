"use client";

import { PortableText } from "@portabletext/react";
import { motion } from "framer-motion";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

interface BlogContentProps {
  article: any;
}

const components = {
  types: {
    image: ({ value }: any) => {
      if (!value?.asset) return null;

      return (
        <div className="my-10">
          <Image
            src={urlFor(value).url()}
            alt={value.alt || "Blog Image"}
            width={600}
            height={600}
            className="w-full rounded-2xl object-cover"
          />
        </div>
      );
    },
  },
  block: {
    h1: ({ children }: any) => (
      <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight my-8">
        {children}
      </h1>
    ),
    h2: ({ children }: any) => (
      <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-900 tracking-tight mt-12 mb-6 border-l-4 border-blue-600 pl-4">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mt-8 mb-4">
        {children}
      </h3>
    ),
    normal: ({ children }: any) => (
      <p className="text-gray-700 text-lg leading-relaxed mb-6">
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc pl-6 my-6 space-y-2 text-gray-700 text-lg">
        {children}
      </ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal pl-6 my-6 space-y-2 text-gray-700 text-lg">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => <li>{children}</li>,
    number: ({ children }: any) => <li>{children}</li>,
  },
};

export default function BlogContent({ article }: BlogContentProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="rounded-3xl border border-gray-100 bg-white p-8 text-gray-800 shadow-sm lg:p-12"
    >
      <div>
        {article?.content ? (
          <PortableText
            value={article.content}
            components={components}
          />
        ) : (
          <p>No content available.</p>
        )}
      </div>
    </motion.article>
  );
}