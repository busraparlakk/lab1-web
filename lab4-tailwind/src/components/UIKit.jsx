import React from 'react';
import Button from './Button';
import Input from './Input';
import Card from './Card';
import Alert from './Alert';

export default function UIKit() {
  return (
    <div className="space-y-12 p-8 max-w-5xl mx-auto bg-white dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100 transition-colors">
      <div className="border-b border-gray-200 dark:border-gray-700 pb-5">
        <h1 className="text-4xl font-extrabold tracking-tight">UI Component Kit</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
          Tailwind CSS v4 ile geliştirilmiş erişilebilir, dark-mode destekli bileşen kütüphanesi.
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-l-4 border-blue-500 pl-3">1. Button Component</h2>
        <div className="space-y-8 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Boyut Varyantları</h3>
            <div className="flex flex-wrap items-end gap-4">
              <Button size="sm">Küçük</Button>
              <Button size="md">Orta Boy</Button>
              <Button size="lg">Büyük Boy</Button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Renk Varyantları</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3 uppercase tracking-wider">Durum (State)</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" disabled className="opacity-50 cursor-not-allowed">
                Disabled Primary
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-l-4 border-green-500 pl-3">2. Input Component</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
          <Input id="name" label="Standart Input" placeholder="Örn: John Doe" />
          <Input id="email" type="email" label="Yardımcı Metinli Input" placeholder="ornek@mail.com" helpText="E-posta adresiniz gizli tutulacaktır." />
          <Input id="error-input" label="Hatalı Input" placeholder="Şifre" type="password" error="Şifre en az 8 karakter olmalıdır" />
          <Input id="disabled-input" label="Disabled Input" disabled value="Değiştirilemez Değer" />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-l-4 border-purple-500 pl-3">3. Card Component</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            variant="elevated"
            title="Elevated (Gölgeli) Card"
            image="https://via.placeholder.com/400x200"
          >
            <p>Varsayılan kart varyantıdır. Arkasında hafif bir gölge bulunur. Hover durumunda gölge belirginleşir.</p>
          </Card>

          <Card
            variant="outlined"
            title="Outlined (Çerçeveli) Card"
          >
            <p className="mb-4">Bu kartın sadece dış çerçevesi vardır, gölgesi yoktur. Sade tasarımlarda tercih edilebilir.</p>
            <Button variant="secondary" size="sm">Eylem 1</Button>
          </Card>

          <Card
            variant="filled"
            title="Filled (Dolgulu) Card"
            footer={<Button size="sm">Kaydet</Button>}
          >
            <p>Arka planı hafif gri (dark mode'da koyu gri) renktedir. Ve altında bir footer alanı içerir.</p>
          </Card>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-l-4 border-amber-500 pl-3">4. Alert Component</h2>
        <div className="space-y-4 bg-gray-50 dark:bg-gray-800 p-6 rounded-xl border border-gray-100 dark:border-gray-700">
          <Alert variant="info" title="Bilgi Mesajı (Info)">
            Sistem güncellemesi bu gece 03:00'te yapılacaktır.
          </Alert>
          
          <Alert variant="success" title="Başarılı (Success)">
            Kullanıcı bilgileriniz sistemimize başarıyla kaydedilmiştir.
          </Alert>
          
          <Alert variant="warning" title="Uyarı (Warning)">
            Şifrenizin süresi 2 gün sonra dolacaktır. Lütfen şifrenizi yenileyin.
          </Alert>
          
          <Alert variant="error" title="Hata (Error)" dismissible onDismiss={() => alert('Dismiss clicked')}>
            Sunucu ile bağlantı kurulamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.
          </Alert>
        </div>
      </section>
    </div>
  );
}
