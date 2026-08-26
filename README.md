# SV Digital — site oficial

Site static, responsive, construit cu HTML, CSS și JavaScript. Nu necesită framework, instalare sau proces de build.

## Previzualizare locală

Deschide `index.html` direct în browser. Pentru o previzualizare identică mediului online, poți porni un server local în folderul proiectului:

```bash
python3 -m http.server 8080
```

Apoi deschide `http://localhost:8080`.

## Publicare pe GitHub

1. Creează un repository nou pe GitHub.
2. Încarcă toate fișierele din acest folder în rădăcina repository-ului.
3. Salvează modificările printr-un commit.

## Publicare pe Cloudflare Pages

1. În Cloudflare Dashboard, deschide **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Selectează repository-ul GitHub creat mai sus.
3. La **Framework preset**, alege `None`.
4. Lasă **Build command** necompletat.
5. La **Build output directory**, introdu `/`.
6. Apasă **Save and Deploy**.

Cloudflare va publica site-ul și va genera automat o adresă `pages.dev`. Fiecare actualizare trimisă pe GitHub va fi publicată automat.

## Înainte de lansare

- Datele de contact publice sunt `valerkasvetlicenco@icloud.com` și Telegram `+373 69 883 611`.
- Formularul generează un email folosind aplicația implicită a vizitatorului. Pentru trimitere directă din pagină, conectează un serviciu de formulare precum Formspree sau Cloudflare Pages Functions.
- Actualizează textele, demo-urile și datele de contact după nevoie.

## Structură

- `index.html` — conținutul site-ului
- `styles.css` — design, animații și responsive
- `script.js` — meniu mobil, formular, modale și animații
- `_headers` — setări de securitate și cache pentru Cloudflare Pages
- `robots.txt` — reguli pentru motoarele de căutare
