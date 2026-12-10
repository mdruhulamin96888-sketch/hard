import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";

// @ts-ignore Next.js handles this stylesheet import at runtime.
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVA Market — Shop smarter",
  description: "A modern marketplace experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}