// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { AuthProvider } from "./context/AuthContext";
import Layout from "./components/Layouts";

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
        <AuthProvider>
          <Layout>{children}</Layout>
        </AuthProvider>
      </body>
    </html>
  );
}
