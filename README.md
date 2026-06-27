# TRUTH Magazine — 3D Flipbook Reader

Interaktywny czytnik magazynów z efektem przewracania stron 3D.  
Działa jako PWA (Progressive Web App) na Androidzie — instalacja bez sklepu Google Play.

---

## 📱 Instalacja na Androidzie (PWA — zalecane)

### Metoda 1 — lokalnie przez USB / WiFi

1. Umieść wszystkie pliki na serwerze WWW lub skorzystaj z narzędzia poniżej
2. Otwórz Chrome na Androidzie i wejdź na adres aplikacji
3. Dotknij menu `⋮` → **"Dodaj do ekranu głównego"**
4. Aplikacja pojawi się jako ikona jak natywna apka

### Metoda 2 — serwer lokalny (Python)

```bash
# Wejdź do folderu z aplikacją
cd truth-magazine-app

# Uruchom serwer
python3 -m http.server 8080

# Na Androidzie (w tej samej sieci WiFi) otwórz:
# http://[IP-komputera]:8080
```

Znajdź swoje IP: `ipconfig` (Windows) lub `ifconfig` (Mac/Linux)

### Metoda 3 — hosting (GitHub Pages / Netlify)

1. Wgraj folder na GitHub
2. Włącz GitHub Pages → Settings → Pages → Branch: main
3. Aplikacja dostępna pod `https://[twój-nick].github.io/[repo]`
4. Na Androidzie otwórz URL → zainstaluj jak w Metodzie 1

---

## 📦 Konwersja do APK (Google Play)

### Użyj PWABuilder (Microsoft — bezpłatny)

1. Wystaw aplikację pod publicznym URL (GitHub Pages)
2. Wejdź na: **https://www.pwabuilder.com**
3. Wklej URL → kliknij **Build My PWA**
4. Wybierz **Android** → pobierz `.aab` lub `.apk`
5. Zainstaluj APK bezpośrednio lub prześlij `.aab` do Google Play Console

### Użyj Bubblewrap (Google — narzędzie CLI)

```bash
npm install -g @bubblewrap/cli
bubblewrap init --manifest https://[twój-url]/manifest.json
bubblewrap build
```

Generuje podpisany `.apk` gotowy do instalacji.

---

## 🎮 Sterowanie

| Akcja | Gest / Klawisz |
|---|---|
| Następna strona | Swipe w lewo / → / Spacja |
| Poprzednia strona | Swipe w prawo / ← |
| Powiększ stronę | Dotknij stronę |
| Spis treści | Przycisk ☰ |
| Skocz do strony | Kliknij pasek postępu |
| Zamknij | Esc |

---

## 📂 Struktura plików

```
truth-magazine-app/
├── index.html       ← główna aplikacja
├── manifest.json    ← konfiguracja PWA (ikona, nazwa, tryb)
├── sw.js            ← service worker (offline, cache)
├── icons/           ← ikony we wszystkich rozmiarach
│   ├── icon-192.png
│   ├── icon-512.png
│   └── ...
└── README.md        ← ten plik
```

---

## ✨ Funkcje

- **Efekt 3D** — animacja przewracania strony jak w prawdziwym magazynie
- **Podwójny rozkład** — dwie strony obok siebie (lewo–prawo)
- **Miniaturki TOC** — panel z podglądem wszystkich stron
- **Powiększenie** — dotknięcie otwiera stronę na pełnym ekranie
- **Prefetch** — wstępne renderowanie kolejnych stron dla płynności
- **Offline** — service worker cache'uje aplikację
- **Share Target** — możliwość otwarcia PDF bezpośrednio z innej aplikacji
- **Responsive** — działa na telefonie, tablecie, desktopie
