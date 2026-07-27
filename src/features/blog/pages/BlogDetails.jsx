import { useParams } from "react-router-dom";
import { blogData } from "../data/blogs";

const BlogDetails = () => {
  const { slug } = useParams();
  const blog = blogData.posts.find((blog) => blog.slug === slug);

  if (!blog) {
    return (
      <div className="bg-[#0B0B0B] text-white min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">التدوينة غير موجودة</h1>
      </div>
    );
  }

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">
      <div className="container mx-auto px-6 py-12 max-w-3xl">
        <span className="inline-block bg-orange-500 text-white text-sm font-bold rounded-full px-4 py-1 mb-4">
          {blog.category}
        </span>

        <h1 className="text-4xl font-bold mb-4 text-right">{blog.title}</h1>

        <div className="flex justify-end items-center gap-4 text-gray-500 text-sm mb-8">
          <span>{blog.author.name}</span>
          <span>•</span>
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-96 object-cover rounded-2xl mb-8"
        />

        <div
          className="text-gray-300 leading-8 text-right whitespace-pre-line"
        >
          {blog.content}
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;