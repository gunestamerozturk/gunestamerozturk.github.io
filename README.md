# Güneş Tamer Öztürk · RPA Developer Portföyü

RPA projelerini ve yetkinliklerini sergileyen Türkçe, tek sayfalı portföy. Site React, TypeScript, Vite, Tailwind CSS ve Lucide ikonlarıyla hazırlanmıştır. Space Grotesk ve Inter, uygulamayla birlikte sunulur.

## Yerel kurulum

Node.js 20.19+ (20.x) veya 22.12+ ve npm gerekir. Git, kaynak sürümlerini yönetmek için kullanılabilir.

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

[Yerel portföyü aç](http://127.0.0.1:5173/).

[Yayındaki portföy](https://gunestamerozturk.github.io/).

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

## GitHub Pages yayını

Bu depo bir kullanıcı sitesi olduğu için Vite kök yolu `/` olarak yapılandırılmıştır. [GitHub Pages ayarlarında](https://github.com/gunestamerozturk/gunestamerozturk.github.io/settings/pages) **Build and deployment → Source → GitHub Actions** seçilir. Workflow, `main` dalına gönderimden sonra Node.js 26.x ile `npm ci`, lint, TypeScript ve production build kontrollerini çalıştırır. Yayınlanan dosyalar `dist/` çıktısından gelir. [Vite yayın kılavuzu](https://vite.dev/guide/static-deploy.html#github-pages) · [GitHub Pages özel workflow kılavuzu](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

### Değişiklik gönderme ve yayını takip etme

1. `git switch main` ve `git pull --ff-only` ile güncel dalı alın. Değişiklikleri yerelde kontrol edin.
2. `git status --short --ignored` ile dosyaları kontrol edin ve yalnızca yayınlanacak dosyaları `git add` ile seçin. `git diff --cached --name-only` ile commit’e girecek dosyaları gözden geçirin. Ardından commit oluşturup `git push` çalıştırın.
3. [GitHub Actions](https://github.com/gunestamerozturk/gunestamerozturk.github.io/actions/workflows/deploy-pages.yml) sayfasında gönderdiğiniz commit’e ait derleme ve dağıtım işlerini izleyin. Dağıtım başarılı olduğunda [yayındaki siteyi](https://gunestamerozturk.github.io/) kontrol edin.

### Önceki çalışan sürüme dönme

Actions geçmişinden önceki başarılı yayının commit’ini belirleyin. `main` dalını güncelledikten sonra soruna neden olan commit’i `git revert <commit>` ile geri alın, yerel kontrolleri çalıştırın ve `git push` yapın. Birden fazla commit’i geri almanız gerekiyorsa en yeniden başlayın. GitHub Actions geri alma commit’ini normal bir yayın olarak dağıtır.

Yayın adresi değişirse [index.html](index.html), [robots.txt](public/robots.txt) ve [sitemap.xml](public/sitemap.xml) içindeki mutlak adresleri birlikte güncelleyin.
