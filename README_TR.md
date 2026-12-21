# FUSE RUN — TikTok LIVE etkileşimli bomba parkuru

İzleyicilerin hediyeleriyle oyunu etkilediği, yayında oynanan bir 3D parkur oyunu. Elinde bomba var, her levelde 20 saniyen var; izleyiciler hediye göndererek sana yardım eder ya da işini zorlaştırır.

*English: see [README_EN.md](README_EN.md)*

## Gereksinimler
- Windows 10/11
- **Node.js 20 veya üstü** (LTS sürümü önerilir): https://nodejs.org
- Güncel bir tarayıcı (Chrome / Edge)
- TikTok LIVE Studio veya OBS

## Kurulum ve başlatma
1. Zip'i bir klasöre **tamamen çıkar** (zip'in içinden çalıştırma).
2. **`DEMO.bat`** dosyasına çift tıkla: sahte izleyicilerle her şeyin çalıştığını gör. Tarayıcı kendiliğinden açılır.
3. Denemeden sonra DEMO penceresini kapat.
4. Yayına başladıktan sonra **`BASLAT.bat`** dosyasına çift tıkla. İlk seferde TikTok kullanıcı adını (@ olmadan) ve Euler Stream API anahtarını sorar, ikisini de kaydeder; sonraki açılışlarda Enter'a basman yeter.
   - **API anahtarı (önemli):** TikTok anahtarsız bağlantıyı çoğu zaman `DEVICE_BLOCKED` hatasıyla reddeder. https://www.eulerstream.com adresinde **ücretsiz** hesap aç (kredi kartı gerekmez), panelden **API Key**'i kopyala ve sorulunca yapıştır. Anahtar bu klasördeki `euler-key.txt` dosyasına kaydedilir; bu dosyayı kimseyle paylaşma.
5. Açılan siyah pencereyi **yayın boyunca açık bırak**. Kapatınca oyun ve hediye bağlantısı durur.

Oyun adresi: `http://localhost:5190/` (5190 doluysa pencerede yazan 5191, 5192… adresi kullanılır).

> Gerekli paketler zip'in içinde gelir (`node_modules`). Paket eksikse `BASLAT.bat` ilk açılışta internetten kendisi kurar.

## TikTok LIVE Studio / OBS ayarı
**Dikey yayın (9:16, telefon izleyicileri için önerilen):**
1. Oyunu adres çubuksuz ayrı bir pencerede aç. Win+R'ye bas ve şunu yaz:
   `chrome --app=http://localhost:5190/` (Edge için `msedge --app=http://localhost:5190/`)
2. Pencereyi **dar ve uzun** yap (ekranın tepesinden görev çubuğuna kadar). Dikey pencerede oyun tam ekrana geçmez, yazılar dikey ekrana göre dizilir.
3. TikTok LIVE Studio'da sol üstten **Portre** görünümünü seç, **Kaynak ekle → Pencere yakalama** ile "FUSE RUN — Canlı Bomba Parkuru" penceresini seç.
4. Önizlemede kaynağa sağ tıkla → **Tam ekran → Ekranı doldur**. Üstte pencere başlık çubuğu görünüyorsa **Kırp** ile kes.
5. Oyun penceresini **kapatma, simge durumuna küçültme ve tam ekran yapma**; oynarken pencereye tıklayıp öne al.

**Yatay yayın (16:9):** oyunu normal tarayıcıda aç, menüden başlat (tam ekrana geçer) ve LIVE Studio'da yatay görünümde pencereyi yakala.
4. Oyun sesini yayına vermek için tarayıcının sesini yakalayan bir ses kaynağı ekle (OBS: "Uygulama Ses Yakalama").

## Hediyeler (varsayılan `config/gifts.json`)
| Hediye | Elmas | Etki |
|---|---|---|
| 🌹 Rose | 1 | Tokat: bomba elinden düşer (3–9 m uzağa) |
| 💖 Finger Heart | 5 | +5 saniye |
| 🍩 Doughnut | 30 | 1 level geri |
| 🎊 Confetti | 100 | Reset'i durdur |
| 💞 Hand Hearts | 100 | 1 level ileri |
| 💸 Money Gun | 500 | 5 level ileri |
| 🌌 Galaxy | 1000 | 5 level geri |
| 🦁 Lion | 29999 | En başa döndür (30 sn uyarıdan sonra Level 1) |

Listede olmayan hediyeler elmas değerine göre eşlenir (`diamondTiers`): 1–9 tokat, 10–99 1 level geri, 100–499 1 level ileri, 500–999 5 level ileri, 1000–4999 5 level geri, 5000+ en başa döndür.

Beğeniler: her 1000 beğenide +5 saniye.

### Hediyeleri değiştirmek
`config/gifts.json` dosyasını Not Defteri ile aç:
- `"name"`: TikTok'taki hediye adı (İngilizce, ör. `"Rose"`).
- `"action"`: şunlardan biri: `slap` (tokat), `time` (+5 sn), `down1`, `down5` (level geri), `up1`, `up5` (level ileri), `reset` (en başa), `stopReset` (reset'i durdur).
- `"icon"`, `"diamonds"`, `"show"`: ekrandaki hediye tablosu için.
- `"port": 8787` değerini **değiştirme** (oyun bu porta bağlanır).

Kaydedince köprü dosyayı kendiliğinden yeniden okur. Oyundaki hediye tablosunun güncellenmesi için tarayıcıda sayfayı yenile (F5). Dosyanın JSON yapısını bozma (virgüller, tırnaklar).

## Pano yazısı (kendi kanal adın)
Oyun menüsünde **"Pano yazısı"** kutusuna kendi kanal adını yaz ve **KAYDET**'e bas (ya da Enter). Stadyumdaki yan panolarda TikTok logosunun yanında bu yazı görünür. Bu tarayıcıda kayıtlı kalır (en çok 24 karakter).

## Kontroller
- **WASD / ok tuşları**: hareket, **fare**: bakış
- **Boşluk**: zıpla, **Shift**: koş
- **Ctrl (ya da C) basılı tut**: eğil
- **Esc / P**: duraklat (devam et, baştan başla, bu leveli baştan oyna)
- **H**: yardım paneli. Test tuşları (1–9, 0 hediye simülasyonu, **F** finale ışınla, **Shift+R** kaydı sıfırla) yalnızca yardım paneli açıkken çalışır.

Menüde **Baştan başla**, **Devam et** ve **Level seç** vardır; ilerleme tarayıcıya kaydedilir.

## Kurallar (kısaca)
- 50 level, her levelde 20 sn. Süre biterse bomba patlar ve bir önceki levele dönersin.
- Engele çarpınca ya da suya düşünce bomba yakındaki platforma düşer (sarı ışıkla işaretlenir), gidip geri al.
- **Final (Level 50):** bomba kürsüye konunca 20 sn sayaç başlar, her hediye sayacı 20'ye döndürür. 20 sn hediye gelmezse bomba göğe fırlar: **KAZANDIN**, yeni sezon başlar.

## Sorun giderme
- **"Node.js bulunamadı"**: https://nodejs.org adresinden LTS sürümünü kur, bilgisayarı yeniden başlat ya da pencereyi kapatıp yeniden aç.
- **Hediyeler gelmiyor / "yayın kapalı"**: köprü yalnızca **canlı yayın açıkken** bağlanır. Önce TikTok'ta yayını başlat, sonra `BASLAT.bat`'ı aç. Kapalıyken açtıysan köprü kendisi tekrar dener.
- **Kullanıcı adı yanlış**: `config/gifts.json` içindeki `"username"` değerini düzelt ya da boş bırak (`""`) ve `BASLAT.bat`'ı yeniden aç.
- **"8787 portu dolu"**: başka bir FUSE RUN / DEMO penceresi açık. Hepsini kapatıp tek pencere aç (DEMO ve BASLAT aynı anda çalışmaz).
- **"5190 portu dolu"**: sorun değil, otomatik olarak sonraki boş port kullanılır; pencerede yazan adresi kullan.
- **`DEVICE_BLOCKED` / imza hatası**: TikTok anahtarsız bağlantıyı reddetti. https://www.eulerstream.com adresinden ücretsiz API anahtarı al, `euler-key.txt` dosyasını sil ve `BASLAT.bat`'ı yeniden aç; anahtarı sorduğunda yapıştır. Ücretsiz plan günde 2.500 bağlantı isteği verir; bir yayın birkaç istek harcar, hediyeler sayılmaz.
- **`401 The provided API Key is invalid`**: anahtar yanlış kopyalanmış. Panelden uzun **API Key** değerini (adını değil) baştan kopyala, `euler-key.txt`'yi sil ve `BASLAT.bat`'ı yeniden aç.
- **Oyun ekranında "Köprü: bağlı değil" yazısı**: siyah pencere kapalı ya da hata vermiş. Penceredeki mesajı oku, `BASLAT.bat`'ı yeniden aç.
- **Windows "bilinmeyen yayımcı" uyarısı**: `.bat` dosyaları düz metindir, Not Defteri ile açıp içeriğini görebilirsin.

## Komut satırından (isteğe bağlı)
```powershell
node server\serve.js --ask            # kullanıcı adını sor, canlı
node server\serve.js kullaniciadi     # bu kullanıcı adıyla canlı (kaydetmez)
node server\serve.js --demo           # sahte izleyiciler
node server\serve.js --port=5200 --no-open
```
