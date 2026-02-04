// frontend/src/components/layout/Layout.tsx
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ChatProvider } from '../../contexts/chatContext';
import ChatbotButton from '../ChatbotButton';
import ChatPanel from '../ChatPanel';

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children, title = 'Todo App' }) => {
  return (
    <ChatProvider>
      <>
        <Head>
          <title>{title}</title>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="description" content="Todo application" />
        </Head>

        <div className="min-h-screen bg-gray-100">
          <header className="bg-indigo-600 text-white shadow">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
              <h1 className="text-xl font-bold">Todo App</h1>
              <nav>
                <ul className="flex space-x-4 items-center">
                  <li>
                    <Link href="/" className="hover:underline">Home</Link>
                  </li>
                  <li>
                    <Link href="/todos" className="hover:underline">Todos</Link>
                  </li>
                  <li>
                    <button
                      onClick={() => {
                        localStorage.clear();
                        window.location.href = '/signin';
                      }}
                      className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition-colors"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          </header>

          <main className="container mx-auto px-4 py-8">
            {children}
          </main>

          <footer className="bg-gray-800 text-white py-6">
            <div className="container mx-auto px-4 text-center">
              <p>© {new Date().getFullYear()} Todo App. All rights reserved.</p>
            </div>
          </footer>

          {/* Chat components */}
          <ChatbotButton />
          <ChatPanel />
        </div>
      </>
    </ChatProvider>
  );
};

export default Layout;