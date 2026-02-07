import "./globals.css";

export const metadata = {
  title: "Therapy Website",
  description: "Professional therapy & mental wellness website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased text-slate-800 bg-white">
        {children}
      </body>
    </html>
  );
}
