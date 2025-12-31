import PageShell from "@/components/PageShell";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <PageShell
      title="Register"
      subtitle="Create your account—simple details, classic design."
      ctaLabel="Already have an account?"
      ctaHref="/login"
    >
      <div className="max-w-xl">
        <div className="rounded-[2rem] bg-slate-50 border border-slate-100 p-10">
          <h2 className="text-2xl font-serif font-bold text-[#0A1128]">Create Account</h2>
          <form className="mt-8 grid gap-4">
            <input
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Full Name"
              name="name"
              type="text"
            />
            <input
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Email"
              name="email"
              type="email"
            />
            <input
              className="rounded-2xl border border-slate-200 bg-white px-5 py-4 outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="Password"
              name="password"
              type="password"
            />
            <button
              type="button"
              className="rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-600 text-[#0A1128] px-10 py-4 font-bold shadow-xl hover:scale-105 active:scale-95 transition-all"
            >
              Register
            </button>
          </form>
          <p className="mt-6 text-sm text-slate-500">
            Already registered?{" "}
            <Link href="/login" className="font-bold text-blue-600 hover:text-blue-700">
              Login
            </Link>
          </p>
        </div>
      </div>
    </PageShell>
  );
}
