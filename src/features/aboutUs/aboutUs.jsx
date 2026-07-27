import { Link } from "react-router-dom";
import {
  FaArrowsRotate,
  FaHandshake,
  FaBolt,
  FaCircleDot,
  FaLayerGroup,
  FaFeather,
  FaNewspaper,
  FaUsers,
  FaEnvelope,
} from "react-icons/fa6";
import { blogData } from "../blog/data/blogs";

const values = [
  {
    icon: FaArrowsRotate,
    title: "دائماً محدث",
    desc: "أحدث الاتجاهات وأفضل الممارسات",
  },
  {
    icon: FaHandshake,
    title: "المجتمع",
    desc: "تعلم مع آلاف المصورين",
  },
  {
    icon: FaBolt,
    title: "تركيز عملي",
    desc: "أمثلة واقعية يمكنك تطبيقها اليوم",
  },
  {
    icon: FaCircleDot,
    title: "الجودة أولاً",
    desc: "محتوى مدروس ومكتوب بخبرة",
  },
];

const AboutUs = () => {
  const authorsCount = new Set(
    blogData.posts.map((p) => p.author.name)
  ).size;

  const stats = [
    { icon: FaLayerGroup, value: `${blogData.categories.length}+`, label: "تصنيف" },
    { icon: FaFeather, value: `${authorsCount}+`, label: "كاتب خبير" },
    { icon: FaNewspaper, value: `${blogData.posts.length}+`, label: "مقالة منشورة" },
    { icon: FaUsers, value: "2مليون+", label: "قارئ شهرياً" },
  ];

  return (
    <div className="bg-[#0B0B0B] text-white">
      {/* Hero */}
      <section className="text-center py-20 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 bg-zinc-900 border border-white/10 rounded-full px-4 py-2 text-sm text-gray-300 mb-6">
            من نحن
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            مهمتنا هي <span className="text-orange-500">الإعلام والإلهام</span>
          </h1>

          <p className="text-gray-400 leading-8 mb-14">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
            المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة
            المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي
            الجودة.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="bg-zinc-900 border border-white/10 rounded-2xl py-6"
                >
                  <Icon className="text-orange-500 text-xl mx-auto mb-3" />
                  <p className="text-2xl font-bold text-orange-500">
                    {s.value}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-2 inline-flex items-center gap-3">
          <span className="w-1 h-8 bg-orange-500"></span>
          قيمنا
        </h2>
        <p className="text-gray-400 mb-12">
          المبادئ التي توجه كل ما نقوم بإنشائه
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div
                key={i}
                className="bg-zinc-900 border border-white/10 rounded-2xl p-8 hover:border-orange-500/50 transition"
              >
                <div className="w-14 h-14 bg-orange-500/10 text-orange-500 rounded-xl flex items-center justify-center text-2xl mx-auto mb-5">
                  <Icon />
                </div>
                <h3 className="font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-6">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-l from-orange-500 to-orange-700 text-center py-16 px-6">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            لديك أسئلة؟ دعنا نتحدث!
          </h2>

          <p className="text-white/90 leading-7 mb-8">
            نحب أن نسمع منك، سواء كان لديك سؤال حول محتوانا، أو تريد
            المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/blogs"
              className="bg-white text-orange-600 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition"
            >
              تصفح المقالات
            </Link>

            
              <a 
              href={`mailto:${blogData.siteInfo.email}`}
              className="inline-flex items-center gap-2 bg-black text-white font-bold px-8 py-3 rounded-full hover:bg-zinc-900 transition"
            >
              <FaEnvelope />
              تواصل معنا
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;