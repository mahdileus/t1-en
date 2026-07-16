import Link from "next/link";
import { HiOutlineCalendar } from "react-icons/hi";

export default function PostCard({ post }) {
  return (
    <div className="relative w-70 h-[400px] rounded-3xl overflow-hidden shadow-lg group">
      {/* Background Image */}
      <img
        src={post.cover}
        alt={post.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay for Readability */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full p-6 text-white space-y-4">
        {/* Date and Icon */}
        <div className="flex items-center gap-2 bg-[#ff9436] text-white text-sm px-3 py-1 rounded-full w-max">
          <HiOutlineCalendar className="text-lg" />
          <span>{new Date(post.createdAt).toLocaleDateString("en-US")}</span>
        </div>

        {/* Post Title */}
        <Link href={`/articles/${post.slug}`} className="text-xl font-bold leading-7">
          {post.title}
        </Link>

        {/* Short Description */}
        <p className="text-sm text-gray-100 leading-6 line-clamp-4 text-left">
          {post.shortDescription}
        </p>
      </div>

      {/* Floating Bottom Button */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow-md z-20">
        <svg
          className="w-4 h-4 text-third"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
