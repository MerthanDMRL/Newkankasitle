# NEWKANKASITLE - EA FC 27 veri esitleme paketi

Bu proje, var olan siyah-sari Newkankasitle sitesini korur. EA FC Clubs
kulup verisini kullanarak SON MACLAR, KADRO, GOL/ASIST/RATING siralamalarini
gunceller. Haberler ve galeri mevcut icerigini korur.

## En kritik bilgi

Bu ZIP basit bir HTML degildir. Netlify Functions ve zamanlanmis gorev
icerir. Sadece `index.html` dosyasini ya da `gallery` klasorunu Netlify'a
atmak otomatik veriyi CALISTIRMAZ.

## Bir kere yapilacak kurulum (tercih edilen yol)

1. ZIP'i acin. En ustte `index.html`, `package.json`, `netlify.toml`,
   `live-data.js`, resimler ve `netlify/functions/` bulunmali.
2. GitHub'da bos bir depo olusturun (orn. `newkankasitle-live`).
3. ZIP icindeki tum proje dosyalarini, klasor yapisini koruyarak o depoya
   yukleyin. `netlify/functions/` klasoru da mutlaka GitHub'a gitmeli.
4. Netlify'da mevcut Newkankasitle projesini acin. Su yolu izleyin:
   `Project configuration > Developer settings > Continuous deployment
    > Repository > Link repository`.
5. GitHub hesabini yetkilendirin ve olusturdugunuz depoyu secin.
   Yeni site olusturmayin; eski sitenin deposunu baglayin.
6. Build ayarlari `netlify.toml` dosyasindan alinmali:
   Build command = `npm run build`, Publish directory = `dist`,
   Functions directory = `netlify/functions`.
7. Deploy tamamlaninca `Functions` bolumunde `club-data` ve `sync-club`
   fonksiyonlarini gorun.

## Kontrol

`https://SITENIZ.netlify.app/.netlify/functions/club-data`

- `"ok": true` ve `"data"` alani: EA baglantisi en az bir veri kaynagindan
  dogrulanabildi. Site icerigi otomatik verilerle degisir.
- HTTP 503: EA verisi Netlify fonksiyonuna gelmiyor olabilir. EA, resmi
  olarak desteklenmeyen uc noktalara istekleri engelleyebilir.
- HTTP 404: Function deploy edilmedi. Build/Functions ayarlarini kontrol edin.
- Netlify panelindeki Functions ekraninda `sync-club` icin `Run now`
  butonunu kullanarak zamanlanmis gorevi hemen test edebilirsiniz.

## Nasil calisir?

- `sync-club`: UTC zamanina gore her 30 dakikada veri kontrolu yapar.
- `club-data`: sitenin okudugu API. Ilk ziyarette kayitli veri yoksa
  EA'ya bir kez baglanmaya calisir.
- Kullanici `Yeniden Kontrol Et` butonuna basarsa, son kontrolun uzerinden
  10 dakikadan fazla gectiyse EA'yi yeniden kontrol eder.
- Son basarili sonuc Netlify Blobs'ta saklanir. EA hata verirse eski
  dogrulanmis veriler korunur ve durum cubugunda uyari gorunur.
- EA son 10 lig macini dondurur. Sistem sonraki kontrollere tanik oldugu
  maclari ayrica Blobs arsivine kaydeder (azami 200 sonuc). Ilk kurulumdan
  ONCEKI tum maclar otomatik getirilemez.
- Sitenin acik oldugu tarayici her 5 dakikada bir kayitli veriyi kontrol eder.
- Haberler mevcut eglence icerigi olarak kalir; otomatik haber uretilmez.

## Ucret ve sinirlar

Netlify Free plan 0 USD'dir, ancak 300 kredi/ay siniri vardir. Islevler,
yukleme trafigi ve bagli diger kullanimlar kredi harcayabilir. Free limit
asildiginda site duraklatilabilir; otomatik ucret kesilmez. Bu cozum
30 dakikada tek esitleme calistirarak gereksiz deploy olusturmaz.

## Bilinen sinir

EA Clubs uc noktalari EA tarafindan resmi/garantili API olarak sunulmaz.
Akamai korumasi sebebiyle Node.js sunucularindan HTTP 403 alinabilir.
Kurulumdan sonra gercek clubId 2434404 icin canli erisimi kontrol edin.

## Proje dosyalari

- `index.html`: mevcut tasarim, haberler, galeri ve statik yedek veriler.
- `live-data.js`: tarayiciya gelen dogrulanmis veriyi ekrana yansitir.
- `netlify/functions/club-data.mjs`: guvenli veri sunumu.
- `netlify/functions/sync-club.mjs`: her 30 dakikada EA sorgusu.
- `netlify/functions/_shared/ea.mjs`: EA erisimi ve hata yonetimi.
- `netlify/functions/_shared/normalize.mjs`: veri esleme kurallari.
- `netlify/functions/_shared/store.mjs`: Netlify Blobs kaydi.
- `tests/normalize.test.mjs`: ornek cevaplarla calisan veri testleri.

## Yerelde kod testi

Node.js 22+ varsa: `npm install`, ardindan `npm test` ve `npm run build`.
Tek dosyalik HTML acildiginda veri senkronu calismaz; serverless ortam gerekir.

Kaynaklar:
- https://1erkandogan.github.io/fc27-clubs-api/endpoints/
- https://docs.netlify.com/build/functions/scheduled-functions/
- https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- https://docs.netlify.com/build/git-workflows/repo-permissions-linking/

Bu proje EA Sports ile baglantili veya EA tarafindan onaylanmis degildir.
