import React from 'react';
import Card from '../Card';
import Button from '../Button';

export default function Projects() {
  return (
    <section id="projeler" className="px-4 py-8 mb-6">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-gray-100 dark:border-gray-700 pb-2">
        Projelerim
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 items-stretch">
        <Card
          title="Wheat Disease Diagnostic"
          image="https://via.placeholder.com/500x280"
          imageAlt="Buğday hastalığı tespit arayüzü"
          variant="elevated"
          footer={
            <Button size="sm" variant="ghost">İncele</Button>
          }
        >
          <div className="flex flex-col h-full justify-between gap-4">
            <p className="text-base text-gray-700 dark:text-gray-300">
              Buğday yapraklarındaki hastalıkların görüntü işleme ve yapay zeka destekli analizle
              tespit edilmesini hedefleyen bir web uygulamasıdır.
            </p>
            <div className="text-sm">
              <span className="font-semibold text-gray-800 dark:text-gray-200">Teknolojiler:</span> React, FastAPI, Python
            </div>
          </div>
        </Card>

        <Card
          title="Restaurant ve Cafe Otomasyonu"
          image="https://via.placeholder.com/500x280"
          imageAlt="Restoran otomasyonu ekranı"
          variant="outlined"
          footer={
            <Button size="sm" variant="ghost">İncele</Button>
          }
        >
          <div className="flex flex-col h-full justify-between gap-4">
            <p className="text-base text-gray-700 dark:text-gray-300">
              Sipariş, masa ve temel yönetim işlemlerini kolaylaştırmak için geliştirilen
              masaüstü / yazılım otomasyonu projesi.
            </p>
            <div className="text-sm">
              <span className="font-semibold text-gray-800 dark:text-gray-200">Teknolojiler:</span> C#, SQL
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
