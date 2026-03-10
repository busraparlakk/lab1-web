import React from 'react';

export default function About() {
  return (
    <section id="hakkimda" className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 md:p-8 mb-6 shadow-sm">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6 border-b-2 border-gray-100 dark:border-gray-700 pb-2">
        Hakkımda
      </h2>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <figure className="shrink-0">
          <img
            src="https://via.placeholder.com/220x220"
            alt="Profil fotoğrafı için yer tutucu görsel"
            className="w-48 h-48 md:w-56 md:h-56 rounded-xl object-cover border border-gray-200 dark:border-gray-700"
          />
          <figcaption className="text-sm text-gray-500 dark:text-gray-400 mt-2 text-center">
            Profil fotoğrafı
          </figcaption>
        </figure>

        <div className="flex-1 space-y-4 text-gray-700 dark:text-gray-300">
          <p className="text-lg leading-relaxed">
            Merhaba, ben Busra. Yazılım geliştirme, web teknolojileri ve kullanıcı dostu
            arayüzler üzerine çalışıyorum. Bu sayfa, Tailwind CSS ve React bileşenleriyle
            yeniden oluşturduğum erişilebilir kişisel portföy örneğidir.
          </p>

          <div>
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-gray-100">Kullandığım Teknolojiler</h3>
            <ul className="flex flex-wrap gap-2">
              <li className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-sm font-medium">HTML5</li>
              <li className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-sm font-medium">Tailwind CSS</li>
              <li className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-sm font-medium">JavaScript</li>
              <li className="px-3 py-1 bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 rounded-md text-sm font-medium">React</li>
              <li className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-md text-sm font-medium">Git & GitHub</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
