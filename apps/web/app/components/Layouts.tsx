import Navbar from "./Navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-gray-900 bg-gray-100 ">
      <Navbar />
      <main className="p-6">{children}</main>
    </div>
  );
}
