// "use client";

// import { motion } from "framer-motion";
// import Image from "next/image";
// import { FiCalendar, FiClock, FiUser } from "react-icons/fi";
// import { urlFor } from "@/sanity/lib/image";

// interface BlogHeroProps {
//   article: any;
// }

// export default function BlogHero({ article }: BlogHeroProps) {
//   const formattedDate = article?._createdAt
//     ? new Date(article._createdAt).toLocaleDateString("en-US", {
//         year: "numeric",
//         month: "long",
//         day: "numeric",
//       })
//     : "";

//   return (
//     <section className="max-w-6xl mx-auto px-6 lg:px-8 pt-10 pb-12">

//       {/* Category */}
//       <motion.div
//         initial={{ opacity: 0, y: 25 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//       >
//         <span className="inline-flex bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
//           {article?.category || "General"}
//         </span>
//       </motion.div>

//       {/* Title */}
//       <motion.h1
//         initial={{ opacity: 0, y: 35 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ delay: 0.15, duration: 0.6 }}
//         className="mt-6 text-3xl md:text-5xl lg:text-4xl font-black leading-tight text-gray-900 max-w-5xl"
//       >
//         {article?.title}
//       </motion.h1>

//       {/* Meta */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.3 }}
//         className="flex flex-wrap items-center gap-5 mt-8 text-gray-500 text-sm"
//       >
//         <div className="flex items-center gap-2">
//           <FiUser />
//           <span>Editorial Team</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <FiCalendar />
//           <span>{formattedDate}</span>
//         </div>

//         <div className="flex items-center gap-2">
//           <FiClock />
//           <span>6 min read</span>
//         </div>
//       </motion.div>

//       {/* Rating */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 0.45 }}
//         className="flex items-center gap-3 mt-6"
//       >
//         <div className="text-yellow-400 text-xl tracking-wide">
//           ★★★★★
//         </div>

//         <span className="font-bold text-gray-800">
//           {article?.rating || "4.8"} / 5
//         </span>
//       </motion.div>

//       {/* Featured Image - High Quality Responsive Fix */}
//       {article?.mainImage && (
//         <motion.div
//           initial={{ opacity: 0, y: 45 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.6 }}
//           className="relative mt-10 w-full aspect-video overflow-hidden rounded-[30px] shadow-2xl bg-gray-100"
//         >
//           <Image
//             src={urlFor(article.mainImage).width(1920).quality(90).url()}
//             alt={article.title || "Blog Cover Image"}
//             fill
//             priority
//             sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1000px"
//             className="object-cover transition-transform duration-700 hover:scale-105"
//           />
//         </motion.div>
//       )}
//     </section>
//   );
// }

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FiCalendar, FiClock, FiUser } from "react-icons/fi";
import { urlFor } from "@/sanity/lib/image";

interface BlogHeroProps {
  article: any;
}

export default function BlogHero({ article }: BlogHeroProps) {
  const formattedDate = article?._createdAt
    ? new Date(article._createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 pb-10">

      {/* Category */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-flex bg-blue-100 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm">
          {article?.category || "General"}
        </span>
      </motion.div>

      {/* Title (Font size issue fixed here) */}
      <motion.h1
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight sm:leading-snug text-gray-900 max-w-5xl tracking-tight"
      >
        {article?.title}
      </motion.h1>

      {/* Meta Information */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 text-gray-600 text-xs sm:text-sm font-medium"
      >
        <div className="flex items-center gap-2">
          <FiUser className="text-blue-600 text-base" />
          <span>Editorial Team</span>
        </div>

        <span className="hidden sm:inline text-gray-300">•</span>

        <div className="flex items-center gap-2">
          <FiCalendar className="text-blue-600 text-base" />
          <span>{formattedDate}</span>
        </div>

        <span className="hidden sm:inline text-gray-300">•</span>

        <div className="flex items-center gap-2">
          <FiClock className="text-blue-600 text-base" />
          <span>6 min read</span>
        </div>
      </motion.div>

      {/* Rating */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45 }}
        className="flex items-center gap-2.5 mt-5"
      >
        <div className="text-yellow-400 text-lg sm:text-xl tracking-tight leading-none">
          ★★★★★
        </div>
        <span className="font-bold text-gray-800 text-sm">
          {article?.rating || "4.8"} <span className="text-gray-400 font-normal">/ 5</span>
        </span>
      </motion.div>

     {/* Featured Image - Auto Height Natural Flow Fix */}
{article?.mainImage && (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.6 }}
    className="relative mt-8 sm:mt-10 w-full max-w-2xl mx-auto overflow-hidden rounded-2xl md:rounded-[30px] shadow-xl"
  >
    <Image
      src={urlFor(article.mainImage).width(1200).quality(90).url()}
      alt={article.title || "Blog Cover Image"}
      width={1200}
      height={800}
      priority
      sizes="(max-width: 768px) 100vw, 800px"
      className="w-full h-auto object-cover transition-transform duration-700 hover:scale-[1.02]"
    />
  </motion.div>
)}
    </section>
  );
}