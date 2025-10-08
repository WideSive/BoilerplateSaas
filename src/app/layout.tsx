import "./globals.css";

export const metadata = {
  title: "Mon App SaaS",
  description: "Description de mon app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans">{children}</body>
    </html>
  );
}
