import Link from "next/link";

export default function ProjectCard({ project }) {
  return (
    <div className="relative w-70 h-[270px] group rounded-3xl overflow-hidden shadow-lg">
      {/* Background Image */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay for text readability */}
      <div className="absolute opacity-0 group-hover:opacity-100 transition-all inset-0 bg-black/50"></div>

      {/* Card Content */}
      <div className="relative z-10 flex flex-col justify-end h-full p-6 text-white space-y-4">
        {/* Project Title */}
        <Link 
          href={`/portfolio/${project.slug}`} 
          className="text-xl opacity-0 group-hover:opacity-100 transition-all font-bold leading-7"
        >
          {project.title}
        </Link>
        
        {/* Short Description */}
        <p className="text-sm opacity-0 group-hover:opacity-100 transition-all leading-6 line-clamp-4 text-left">
          {project.shortDescription}
        </p>
      </div>
    </div>
  );
}
