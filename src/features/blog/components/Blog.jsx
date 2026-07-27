const Blog = ({ blogData, fullWidth, listView }) => {
  const { title, image, excerpt, category } = blogData;

  if (listView) {
    return (
      <div className="flex bg-zinc-900 rounded-2xl overflow-hidden hover:-translate-y-1 transition">
        <img
          src={image}
          alt={title}
          className="w-48 h-40 object-cover flex-shrink-0"
        />
        <div className="p-5 text-right flex-1">
          <span className="inline-block bg-orange-500 text-white text-xs font-bold rounded-full px-3 py-1 mb-2">
            {category}
          </span>
          <h3 className="text-white text-xl font-bold mb-2">{title}</h3>
          <p className="text-gray-400 text-sm line-clamp-2">{excerpt}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-zinc-900 rounded-2xl overflow-hidden hover:-translate-y-1 transition ${
        fullWidth ? "w-full md:w-1/2 mx-auto" : "w-full"
      }`}
    >
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-5 text-right">
        <span className="inline-block bg-orange-500 text-white text-xs font-bold rounded-full px-3 py-1 mb-3">
          {category}
        </span>
        <h3 className="text-white text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-400 text-sm line-clamp-2">{excerpt}</p>
      </div>
    </div>
  );
};

export default Blog;