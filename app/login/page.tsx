import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In | WeColax",
  description: "Sign in to your WeColax Business or Creator dashboard with email OTP.",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <>
      <Navbar simple />
      <main className="flex-1 min-h-[100dvh] bg-muted/10 px-4 pt-28 pb-16 flex flex-col justify-center">
        <div className="w-full max-w-md mx-auto mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to home
          </Link>
        </div>
        <LoginForm />
      </main>
      <Footer />
    </>
  );
}
