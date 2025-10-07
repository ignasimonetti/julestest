import Link from "next/link";
import { Mountain } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted py-12 px-4 md:px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-start gap-4">
          <Link href="#" className="flex items-center gap-2" prefetch={false}>
            <Mountain className="h-6 w-6" />
            <span className="font-semibold">OneDollar</span>
          </Link>
          <p className="text-muted-foreground text-sm">
            A clone of a Framer template, built with modern web technologies.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="grid gap-2">
            <h4 className="font-semibold">Categories</h4>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Investing
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Finance
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Wealth
            </Link>
          </div>
          <div className="grid gap-2">
            <h4 className="font-semibold">Pages</h4>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Home
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              About
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Contact
            </Link>
          </div>
          <div className="grid gap-2">
            <h4 className="font-semibold">Social</h4>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Twitter
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              LinkedIn
            </Link>
            <Link href="#" className="text-sm hover:underline" prefetch={false}>
              Instagram
            </Link>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-8 pt-8 border-t border-border flex items-center justify-between text-sm text-muted-foreground">
        <p>&copy; 2024 OneDollar. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="#" className="hover:underline" prefetch={false}>
            Privacy Policy
          </Link>
          <Link href="#" className="hover:underline" prefetch={false}>
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}