import {
  FaGithub,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0B0B0B] text-white border-t border-white/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="text-right">
            <div className="flex justify-end items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center text-3xl font-bold">
                ع
              </div>
              <h2 className="text-4xl font-bold">عدسة</h2>
            </div>

            <p className="text-gray-400 leading-8">
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
              المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>

            <div className="flex justify-end gap-3 mt-8">
             {[FaYoutube, FaLinkedinIn, FaGithub, FaXTwitter].map(
  (Icon, index) => (
    <a
      key={index}
      href="#"
      className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center hover:bg-orange-500 transition"
    >
      <Icon />
    </a>
  )
)}
            </div>
          </div>

          {/* Explore */}
          <div className="text-right">
            <Title>استكشف</Title>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#">الرئيسية</a></li>
              <li><a href="#">المدونة</a></li>
              <li><a href="#">من نحن</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="text-right">
            <Title>التصنيفات</Title>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#">إضاءة</a></li>
              <li><a href="#">بورتريه</a></li>
              <li><a href="#">مناظر طبيعية</a></li>
              <li><a href="#">تقنيات</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="text-right">
            <Title>ابقَ على اطلاع</Title>
            <p className="text-gray-400 mb-6">
              اشترك للحصول على أحدث المقالات والتحديثات.
            </p>

            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full h-14 bg-zinc-900 rounded-2xl px-5 outline-none border border-zinc-800 focus:border-orange-500 text-right"
            />

            <button className="w-full h-14 mt-5 rounded-full bg-orange-500 hover:bg-orange-600 transition font-bold">
              اشترك
            </button>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500">
          <div className="flex gap-6">
            <a href="#">سياسة الخصوصية</a>
            <a href="#">شروط الخدمة</a>
          </div>

          <p className="mt-5 md:mt-0">
            © 2026 عدسة. صُنع بكل
            <span className="text-orange-500 mx-1">❤</span>
            جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

const Title = ({ children }) => (
  <h3 className="text-2xl font-bold flex justify-end items-center gap-3 mb-8">
    <span className="w-10 h-[2px] bg-orange-500"></span>
    {children}
  </h3>
);

export default Footer;