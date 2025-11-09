import type { Metadata } from 'next';
import Link from 'next/link';
import { Cloud } from 'lucide-react';
import './globals.css';

export const metadata: Metadata = {
  title: 'Weather Queue System',
  description: 'Redis-based weather data fetching system',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center space-x-8">
                <div className="flex items-center space-x-2">
                  <Cloud className="h-6 w-6 text-blue-600" />
                  <span className="font-bold text-xl">Weather Queue</span>
                </div>
                <div className="flex space-x-4">
                  <Link 
                    href="/" 
                    className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link 
                    href="/weather"
                    className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md transition-colors"
                  >
                    Weather Data
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}
