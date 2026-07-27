import { Link } from "react-router-dom";
import {
  FaArrowLeft,
  FaCircleInfo,
  FaSun,
  FaMountain,
  FaUser,
  FaGear,
  FaLayerGroup,
} from "react-icons/fa6";
import { blogData } from "../blog/data/blogs";

const categoryIcons = {
  "إضاءة": FaSun,
  "مناظر طبيعية": FaMountain,
  "بورتريه": FaUser,
  "معدات": FaGear,
  "تقنيات": FaLayerGroup,
};

const Home = () => {
  const posts = blogData.posts;
  const featuredPosts = posts.filter((p) => p.featured).slice(0, 3);
  const latestPosts = [...posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const authorsCount = new Set(posts.map((p) => p.author.name)).size;

  const categoriesWithCount = blogData.categories.map((c) => ({
    ...c,
    realCount: posts.filter((p) => p.category === c.name).length,
  }));

  return (
    <div className="bg-[#0B0B0B] text-white">
      {/* ================= Hero Section ================= */}
      <section className="text-center py-24 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-4xl">
          <span className="inline-flex items-center gap-2 bg-zinc-900 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300 mb-8">
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            مرحباً بك في عدسة
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            اكتشف <span className="text-orange-500">فن</span> <br />
            التصوير الفوتوغرافي
          </h1>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10 leading-8">
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 transition text-white font-bold px-6 py-3 rounded-full"
            >
              <FaArrowLeft />
              استكشف المقالات
            </Link>

            <Link
              to="/about-us"
              className="inline-flex items-center gap-2 bg-zinc-900 border border-white/10 hover:bg-zinc-800 transition text-white font-bold px-6 py-3 rounded-full"
            >
              <FaCircleInfo />
              اعرف المزيد
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-zinc-900 border border-white/10 rounded-2xl py-6">
              <p className="text-3xl font-bold text-orange-500">
                {authorsCount}
              </p>
              <p className="text-gray-400 text-sm mt-1">كاتب</p>
            </div>
            <div className="bg-zinc-900 border border-white/10 rounded-2xl py-6">
              <p className="text-3xl font-bold text-orange-500">
                {blogData.categories.length}
              </p>
              <p className="text-gray-400 text-sm mt-1">تصنيفات</p>
            </div>
            <div className="bg-zinc-900 border border-white/10 rounded-2xl py-6">
              <p className="text-3xl font-bold text-orange-500">10ألف+</p>
              <p className="text-gray-400 text-sm mt-1">قارئ</p>
            </div>
            <div className="bg-zinc-900 border border-white/10 rounded-2xl py-6">
              <p className="text-3xl font-bold text-orange-500">
                {posts.length}
              </p>
              <p className="text-gray-400 text-sm mt-1">مقالة</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= Featured Posts ================= */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="text-right">
            <span className="inline-block bg-zinc-900 border border-white/10 rounded-full px-4 py-1 text-sm text-orange-500 mb-3">
              مميز
            </span>
            <h2 className="text-3xl font-bold mb-2">مقالات مختارة</h2>
            <p className="text-gray-400">محتوى منتقى ليبدأ رحلة تعلمك</p>
          </div>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 transition text-white font-bold px-5 py-2 rounded-full self-start md:self-auto"
          >
            <FaArrowLeft />
            عرض الكل
          </Link>
        </div>

        <div className="flex flex-col gap-6">
          {featuredPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blogs/${post.slug}`}
              className="flex flex-col md:flex-row bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:border-orange-500/50 transition"
            >
              {/* Text */}
              <div className="flex-1 p-6 text-right order-2 md:order-1">
                <div className="flex items-center justify-end gap-3 mb-3">
                  <span className="bg-orange-500/10 text-orange-500 text-xs font-bold rounded-full px-3 py-1">
                    {post.category}
                  </span>
                  <span className="text-gray-500 text-xs">
                    {post.readTime}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-orange-500 text-sm font-bold inline-flex items-center gap-1">
                    اقرأ المقال
                    <FaArrowLeft className="text-xs" />
                  </span>

                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <p className="text-sm font-bold">{post.author.name}</p>
                      <p className="text-gray-500 text-xs">{post.date}</p>
                    </div>
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="relative w-full md:w-2/5 h-56 md:h-auto order-1 md:order-2">
                <span className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold rounded-full px-3 py-1 flex items-center gap-1">
                  ★ مميز
                </span>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= Categories ================= */}
      <section className="container mx-auto px-6 py-20 text-center border-t border-white/10">
        <span className="inline-block bg-zinc-900 border border-white/10 rounded-full px-4 py-1 text-sm text-orange-500 mb-3">
          التصنيفات
        </span>
        <h2 className="text-3xl font-bold mb-2">استكشف حسب الموضوع</h2>
        <p className="text-gray-400 mb-10">
          اعثر على محتوى مصمم حسب اهتماماتك
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categoriesWithCount.map((c) => {
            const Icon = categoryIcons[c.name] || FaLayerGroup;
            return (
              <Link
                key={c.name}
                to="/blogs"
                className="bg-zinc-900 border border-white/10 hover:border-orange-500/50 transition rounded-2xl p-6"
              >
                <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center text-xl mx-auto mb-4">
                  <Icon />
                </div>
                <p className="font-bold mb-1">{c.name}</p>
                <p className="text-gray-500 text-sm">{c.realCount} مقالة</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= Latest Posts ================= */}
      <section className="container mx-auto px-6 py-20 border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="text-right">
            <span className="inline-block bg-zinc-900 border border-white/10 rounded-full px-4 py-1 text-sm text-orange-500 mb-3">
              الأحدث
            </span>
            <h2 className="text-3xl font-bold mb-2">أحدث المقالات</h2>
            <p className="text-gray-400">محتوى جديد طازج من المطبعة</p>
          </div>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-orange-500 font-bold self-start md:self-auto"
          >
            <FaArrowLeft />
            عرض جميع المقالات
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blogs/${post.slug}`}
              className="block bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-1 transition"
            >
              <div className="relative">
                <span className="absolute top-3 right-3 bg-black/60 text-white text-xs font-bold rounded-full px-3 py-1">
                  {post.category}
                </span>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              </div>

              <div className="p-5 text-right">
                <p className="text-gray-500 text-xs mb-2">
                  {post.readTime} · {post.date}
                </p>
                <h3 className="text-lg font-bold mb-2 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2">
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <p className="text-sm font-bold">{post.author.name}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;