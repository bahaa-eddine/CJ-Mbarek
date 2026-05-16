import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-950 flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl font-black text-white/10 mb-4">404</div>
      <h1 className="text-3xl font-bold text-white mb-4">الصفحة غير موجودة / Page introuvable</h1>
      <p className="text-slate-400 text-base mb-8 max-w-md">
        الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
        <br />
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link href="/" className="bg-gold-400 hover:bg-gold-500 text-navy-950 font-bold px-6 py-3 rounded-xl text-sm transition-colors">
          الرئيسية
        </Link>
        <Link href="/fr" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm border border-white/20 transition-colors">
          Accueil
        </Link>
      </div>
    </div>
  );
}
