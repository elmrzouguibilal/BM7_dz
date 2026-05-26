"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">LifeFlow AI</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link href="/dashboard/schedule" className="hover:text-foreground transition-colors">
              إنشاء جدول
            </Link>
            <Link href="#features" className="hover:text-foreground transition-colors">
              الميزات
            </Link>
            <Link href="#how-it-works" className="hover:text-foreground transition-colors">
              كيف يعمل
            </Link>
          </div>

          <div className="text-sm text-muted-foreground">
            © 2025 LifeFlow AI. جميع الحقوق محفوظة.
          </div>
        </div>
      </div>
    </footer>
  );
}
