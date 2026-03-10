import React from 'react';

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 mt-4 p-4 md:px-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Ad Soyad</h1>
      <nav aria-label="Ana navigasyon">
        <ul className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
          <li>
            <a href="#hakkimda" className="inline-block px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
              Hakkımda
            </a>
          </li>
          <li>
            <a href="#projeler" className="inline-block px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
              Projelerim
            </a>
          </li>
          <li>
            <a href="#iletisim" className="inline-block px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-800 rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors">
              İletişim
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
