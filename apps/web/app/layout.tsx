import Layout from "./components/Layouts";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Media Vault",
  description: "Secure personal file storage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
