import { useState } from "react";
import { Link } from "react-router-dom";
import { FaMagnifyingGlass, FaList, FaGrip, FaNewspaper } from "react-icons/fa6";
import Blog from "../components/Blog";
import { blogData } from "../data/blogs";

const Blogs = () => {
  const [blogs] = useState(blogData);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list"

  // فلترة بالكاتيجوري + البحث مع بعض
  const filteredPosts = blogs.posts.filter((blog) => {
    const matchesCategory = selectedCategory
      ? blog.category === selectedCategory
      : true;

    const matchesSearch = blog.title
      .toLowerCase()
      .includes(searchText.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleFilter = (category) => {
    setSelectedCategory(category);
  };

  const clearFilter = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="bg-[#0B0B0B] text-white min-h-screen">
      {/* Hero */}
      <section className="text-center py-20 px-6 border-b border-white/10">
        <div className="container mx-auto">
          <span className="inline-flex items-center gap-2 bg-zinc-900 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300 mb-6">
            <FaNewspaper className="text-orange-500" />
            مدونتنا
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
          </span>

          <h1 className="text-5xl font-bold mb-4">
            استكشف <span className="text-orange-500">مقالاتنا</span>
          </h1>

          <p className="text-gray-400 text-lg">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-10">
        {/* Categories + Search */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-center mb-8">
          <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
            <button
              onClick={clearFilter}
              className={`rounded-full px-5 py-2 font-bold transition ${
                selectedCategory === null
                  ? "bg-orange-500 text-white"
                  : "bg-zinc-900 text-gray-300 hover:bg-zinc-800"
              }`}
            >
              جميع المقالات
            </button>

            {blogs.categories.map((c) => (
              <button
                key={c.name}
                onClick={() => handleFilter(c.name)}
                className={`rounded-full px-5 py-2 font-bold transition ${
                  selectedCategory === c.name
                    ? "bg-orange-500 text-white"
                    : "bg-zinc-900 text-gray-300 hover:bg-zinc-800"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
           <FaMagnifyingGlass className="absolute top-1/2 -translate-y-1/2 right-4 text-gray-500" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="ابحث في المقالات..."
              className="w-full bg-zinc-900 border border-white/10 rounded-full py-3 pr-12 pl-4 text-right outline-none focus:border-orange-500 transition"
            />
          </div>
        </div>

        {/* View toggle + count */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-400">
            عرض {filteredPosts.length} مقالات
          </p>

          <div className="flex items-center gap-2 bg-zinc-900 rounded-xl p-1">
            <button
              onClick={() => setViewMode("list")}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${
                viewMode === "list"
                  ? "bg-zinc-800 text-white"
                  : "text-gray-500 hover:text-white"
              }`}
            >
              <FaList />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition ${
                viewMode === "grid"
                  ? "bg-orange-500 text-white"
                  : "text-gray-500 hover:text-white"
              }`}
            >
              <FaGrip />
            </button>
          </div>
        </div>

        {/* Posts */}
        {filteredPosts.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-3 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {filteredPosts.map((blog) => (
              <Link key={blog.id} to={`/blogs/${blog.slug}`}>
                <Blog blogData={blog} fullWidth={false} listView={viewMode === "list"} />
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 py-20">
            لا توجد نتائج مطابقة لبحثك.
          </p>
        )}
      </div>
    </div>
  );
};

export default Blogs;