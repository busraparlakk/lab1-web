import React, { useState } from 'react';
import Input from '../Input';
import Button from '../Button';
import Alert from '../Alert';

export default function Contact() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000); // 3 sn sonra kapat
  };

  return (
    <section id="iletisim" className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 md:p-8 shadow-sm">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 border-b-2 border-gray-100 dark:border-gray-700 pb-2">
        İletişim
      </h2>

      {success && (
        <Alert variant="success" title="Başarılı!" className="mb-6">
          Mesajınız tarafıma ulaşmıştır. En kısa sürede yanıt vereceğim.
        </Alert>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
        <Input
          id="adSoyad"
          label="Ad Soyad"
          required
          minLength="3"
        />

        <Input
          id="eposta"
          type="email"
          label="E-posta"
          required
        />

        <div className="space-y-1">
          <label htmlFor="konu" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Konu
          </label>
          <select
            id="konu"
            required
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            <option value="">Lütfen seçiniz</option>
            <option value="proje">Proje İş Birliği</option>
            <option value="staj">Staj / Kariyer</option>
            <option value="geri-bildirim">Geri Bildirim</option>
            <option value="diger">Diğer</option>
          </select>
        </div>

        <div className="space-y-1">
          <label htmlFor="mesaj" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Mesaj
          </label>
          <textarea
            id="mesaj"
            rows="5"
            required
            minLength="10"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 resize-y min-h-[120px]"
          ></textarea>
        </div>

        <div className="pt-2">
          <Button variant="primary" type="submit" size="lg">Gönder</Button>
        </div>
      </form>
    </section>
  );
}
