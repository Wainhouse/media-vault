export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-gray-900 bg-gray-100 ">
      <header className="flex flex-col items-center justify-between px-6 py-4 mx-auto bg-white shadow">
        <h1 className="text-xl font-bold">Media Vault</h1>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
