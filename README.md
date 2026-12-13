# Güneş Tamer Öztürk · RPA Developer Portföyü

RPA projelerini ve yetkinliklerini sergileyen Türkçe, tek sayfalı portföy. Site React, TypeScript, Vite, Tailwind CSS ve Lucide ikonlarıyla hazırlanmıştır. Space Grotesk ve Inter, uygulamayla birlikte sunulur.

## Yerel kurulum

Node.js 20.19+ (20.x) veya 22.12+ ve npm gerekir. Git, kaynak sürümlerini yönetmek için kullanılabilir.

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

[Yerel portföyü aç](http://127.0.0.1:5173/).

```powershell
npm run lint
npm run typecheck
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

`npm run build` TypeScript kontrolünü yapar ve statik dosyaları `dist/` klasörüne üretir. Son komut bu çıktıyı [yerel olarak önizler](http://127.0.0.1:4173/).

## Proje yapısı

```text
public/
  documents/           Onaylı Türkçe ve İngilizce CV dosyaları
  favicon.svg
  images/              WebP giriş görseli ve sosyal paylaşım kartı
src/
  components/         Navigasyon, bölümler, kartlar ve CV seçicisi
  data/               Profil, yetkinlikler ve projeler
  types/              Yetkinlik, akış, proje ve CV türleri
  App.tsx             Sayfa bölümlerinin sırası
  index.css           Renkler, tipografi ve duyarlı yerleşim
  main.tsx            React giriş noktası
index.html            Sayfa başlığı, SEO ve paylaşım etiketleri
references/          Yerel kaynaklar, Git ve derleme dışında
```

## İçerik güncelleme

- Profil, tanıtım, iletişim adresleri ve navigasyon metinlerini [profile.ts](src/data/profile.ts) dosyasında düzenleyin. Kariyer durumu için `availableForWork` değerini değiştirin.
- Yetkinlik kartlarının başlıkları, açıklamaları, ikonları ve beşer alt maddesi [skills.ts](src/data/skills.ts) dosyasındadır.
- Yeni proje için [projects.ts](src/data/projects.ts) içindeki `projects` dizisine benzersiz bir `id`, proje adı, iş problemi, açıklama, yöntem ve teknoloji listesiyle kayıt ekleyin. `steps` dizisi görsel akışın sırasını, her adımın `label` ve `icon` alanları da görünümünü belirler. `accentStep` vurgulanacak adımın sıfırdan başlayan indeksidir. Her doğrulanmış depo için `repositories` dizisine `label` ve `href` ekleyin. Gerekirse `status` alanına projenin güncel durumunu yazın. Kart bileşenleri bu verileri otomatik olarak kullanır.
- Renk paleti ve yazı tipi ayarları [index.css](src/index.css) dosyasındaki `:root` değişkenlerindedir. Paylaşım kartı [public/images/portfolio-preview.png](public/images/portfolio-preview.png) dosyasındadır.

## Özgeçmiş dosyaları

Türkçe ve İngilizce CV'lerin onaylı kopyaları `public/documents/` klasöründe yer alır. İki PDF de ana giriş ve iletişim bölümlerinden indirilebilir.

1. Paylaşımına onay verilen PDF'nin kişisel bilgilerini gözden geçirin ve dosyayı `public/documents/` klasörüne ekleyin. Dosya adları `Gunes-Tamer-Ozturk-CV-TR.pdf` ve `Gunes-Tamer-Ozturk-CV-EN.pdf` olmalıdır.
2. [profile.ts](src/data/profile.ts) içindeki ilgili `resumes` kaydında `href` değerini `/documents/` ile başlayan PDF yoluna ayarlayın. Sadece bir dil onaylandıysa diğer kaydın `href` değeri `null` kalabilir.
3. Ana girişte dil seçicisinden, iletişim bölümünde doğrudan dosya düğmesinden indirerek her onaylı PDF'nin açıldığını ve doğru adla kaydedildiğini kontrol edin. PDF değiştiğinde yeniden derleyin.

## Yayın öncesi içerik doğrulaması

- Generate Yearly Report için iki CV’deki Dispatcher ve Performer adresleri kullanıldı. SAP projesinin depo adresi CV’deki kayıt, herkese açık GitHub depo listesi ve dosya eki akışını anlatan proje paylaşımı üzerinden eşleştirildi. SAP kartındaki işlem durumu güncelleme adımının kapsamı proje sahibince teyit edilmeli.
- AI Destekli Kariyer Danışmanı ve UiPath Otopark Otomasyonu kartlarındaki akışlar kendi depo belgelerine dayanır. [UiPath-JobFinder](https://github.com/gunestamerozturk/UiPath-JobFinder#readme) · [UiPath-Otopark_Otomasyonu](https://github.com/gunestamerozturk/UiPath-Otopark_Otomasyonu#readme)
- CV’lerde doğrudan ya da aynı ayrıntıda gösterilmeyen yetkinlikleri yayın öncesi teyit edin. Bu kapsamda süreç haritalandırma, BPMN, otomasyon uygunluk analizi ve PDD, SDD, State Machine, modüler ve yeniden kullanılabilir workflow tasarımı, Retry, Studio Web, Selector yönetimi, REST API, HTTP Request ve API Response yönetimi, XML işleme ve Orchestrator Process yönetimi bulunuyor. CV’lerde süreç analizi, REFramework, Dispatcher–Performer, Exception Handling, SAP ve SQL, JSON/CSV, Orchestrator Queue/Assets/Triggers, OCR, IXP, Document Understanding, Autopilot ve LLM kullanımı için örnekler yer alıyor.
- Türkçe ve İngilizce CV paylaşım onayı `references/links.txt` dosyasına kaydedildi. LinkedIn ve GitHub profil adresleri ile e-posta aynı dosyadan alınır.

## GitHub ve Vercel

1. Yayın onayı verildiğinde GitHub’da bir depo oluşturun. Proje klasöründe `git init` ile başlayın ve `git status --ignored` ile `references/`, `node_modules/`, `dist/` ve yerel dosyaların dışarıda kaldığını kontrol edin.
2. Uygulama kaynaklarını ve `package-lock.json` dosyasını `git add .` ile hazırlayın. `git diff --cached --name-only` ile aktarılacak dosyaları inceleyin, commit oluşturun ve kendi GitHub deponuzu `origin` olarak ekleyip ana dalı gönderin.
3. Vercel’de GitHub deponuzu içe aktarın. Framework olarak **Vite**, kurulum komutu olarak `npm ci`, derleme komutu olarak `npm run build` ve çıktı dizini olarak `dist` kullanın. Yerel üretim kontrolü Node.js 26.x ile yapıldı. Bölüm bağlantıları URL parçası kullandığı için Vercel’de genel bir yönlendirme kuralı gerekmez. [Vercel Vite kılavuzu](https://vercel.com/docs/frameworks/frontend/vite) · [Node.js sürümleri](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
4. Nihai HTTPS adresi belirlendiğinde [index.html](index.html) içinde canonical adresi ve `og:url` değerini tamamlayın. `og:image` ve `twitter:image` için paylaşım görselinin tam HTTPS adresini kullanın. İlk yayın sonrası gerçek adreste sayfa durumunu, paylaşım önizlemelerini ve iki CV indirmesini kontrol edin.
