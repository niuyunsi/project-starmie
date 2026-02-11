import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function WishLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">⭐</div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Wish Analytics</h1>
              <p className="text-sm text-gray-500">Honkai: Star Rail</p>
            </div>
          </div>
          <Link href="/">
            <Button variant="outline">Home</Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </main>
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
          <p>Wish data analytics tool for Honkai: Star Rail</p>
        </div>
      </footer>
    </div>
  );
}
