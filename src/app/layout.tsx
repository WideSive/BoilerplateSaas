import ThemeWrapper from "@/components/ThemeWrapper";
import { Navbar } from "@/components/ui/Navbar";
import "./globals.css";

export const metadata = {
  title: "Mon App SaaS",
  description: "Boilerplate Next 14 - Clean Architecture - Tailwind 3 - Prisma - Supabase - DaisyUI - Shadcn",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light" suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeWrapper>
          <Navbar />
          <main className="flex-1">{children}</main>
        </ThemeWrapper>
      </body>
    </html>
  );
}
