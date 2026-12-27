# Ashok Zari Stores – website

A simple website made of plain files. No special software is needed to edit or host it.

## What is in the folder

```
index.html          the page itself (all the words and sections)
favicon.svg         the small icon shown in the browser tab
css/style.css       colours, fonts and layout
js/config.js        SHOP DETAILS – WhatsApp number, phone, address, hours, map link
js/main.js          fills in the product list, the promise section and the shop details
js/loom.js          the moving handloom picture at the top
assets/img/         put your photos here (see assets/img/README.md)
```

`.reference-artifact.html` is the original approved design, kept for reference. It is not used by the site.

## 1. Change the shop details (js/config.js)

Open `js/config.js` in any text editor (Notepad, TextEdit, VS Code) and change the text between the quote marks:

- `WHATSAPP_NUMBER` – country code + number, digits only, e.g. `"919876543210"`.
- `WHATSAPP_MESSAGE` – the message that is typed in for the customer.
- `PHONE_DISPLAY` – the phone number as it should appear, e.g. `"+91 98765 43210"`. Tapping it on a mobile calls it.
- `ADDRESS`, `HOURS` – shown in the "Visit us" section.
- `MAPS_URL` – in Google Maps, find the shop, tap **Share**, copy the link and paste it here. The "Directions" button will open it.

Save, then refresh the page. As soon as a real WhatsApp number is entered (no "X" in it), all four WhatsApp buttons open WhatsApp
and the "Preview: address, hours…" line at the bottom disappears by itself. Until then the buttons just scroll to the contact section.

## 2. Add photos

1. Prepare the photos as described in `assets/img/README.md` and copy them into `assets/img/`.
2. Open `index.html` and replace each grey placeholder box with an `<img>` that keeps the same class:

Zari cones (About section) – replace

```html
<div class="slot">Photo: zari cones, close up</div>
```

with

```html
<img class="slot" src="assets/img/zari-cones.webp" alt="Zari cones, close up" width="840" height="1050" loading="lazy" style="object-fit:cover">
```

Owner photo – replace

```html
<div class="slot">Owner photo</div>
```

with

```html
<img class="slot" src="assets/img/owner.webp" alt="Owner of Ashok Zari Stores" width="400" height="400" loading="lazy" style="object-fit:cover">
```

Shop / map (Contact section) – replace

```html
<div class="slot map">Map of the shop</div>
```

with

```html
<img class="slot map" src="assets/img/shop.webp" alt="Ashok Zari Stores, Varanasi" loading="lazy" style="object-fit:cover">
```

Keeping `class="slot"` (and `map`) keeps the same shape: arch for the cones, circle for the owner, rounded box for the shop.
Also write the owner's real line and name in the "Owner" section of `index.html`.

## 3. Look at it on your computer

Open a terminal in this folder and run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. (Double-clicking `index.html` also works.) Press Ctrl+C in the terminal to stop.

## 4. Put it online for free

**Netlify (easiest)**
1. Go to https://app.netlify.com/drop and sign up (free).
2. Drag this whole folder onto the page. In a few seconds you get a link like `something.netlify.app`.
3. To update later: open the site in Netlify → **Deploys** → drag the folder again.

**GitHub Pages**
1. Create a free account at https://github.com and make a new public repository.
2. Click **Add file → Upload files**, drag in everything from this folder, and click **Commit changes**.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
   The site appears at `https://<your-username>.github.io/<repository-name>/` after a minute or two.

## 5. Use your own domain (e.g. ashokzari.in)

1. Buy the domain from any registrar (GoDaddy, Hostinger, Namecheap, BigRock…).
2. **Netlify:** Site → **Domain management → Add a domain**, type your domain, and follow the steps. Netlify shows the DNS records
   to add at your registrar (or lets you switch to Netlify DNS). HTTPS is turned on automatically.
3. **GitHub Pages:** **Settings → Pages → Custom domain**, type your domain and save. At your registrar add a `CNAME` record for `www`
   pointing to `<your-username>.github.io`, and `A` records for the bare domain pointing to
   185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153. Then tick **Enforce HTTPS**.

DNS changes can take a few hours to start working.
