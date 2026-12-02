# Levi Yudharaj – lead gen website

Two pages, no build step, free to host on GitHub Pages.

- `index.html` – the home page (hook, life-stage picker, steps, about, FAQ, WhatsApp booking form)
- `checks.html` – the 8 free money checks (open one directly with `checks.html#leak`, `#pay`, `#hospital`, `#legacy`, `#retire`, `#mistakes`, `#overpay`, `#truths`)
- `images/levi.jpg` – add your own photo here (square or portrait, under 500 KB)
- `dashboard.html` – your private lead dashboard (only works with your secret key)
- `config.js`, `track.js`, `tracking/Code.gs` – anonymous visit tracking; setup in `SETUP-TRACKING.md`

## Put it online (about 20 minutes)

1. Create a free account at github.com.
2. Click **New repository**. Name it e.g. `levi-website`. Set it to **Public**. Create it.
3. Click **Add file → Upload files**. Drag in everything from this folder (including the `images` folder). Click **Commit changes**.
4. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**. Save.
5. Wait 1–2 minutes. Your site is live at `https://<your-username>.github.io/levi-website/`.

## Use your own domain

1. Buy a domain (e.g. `leviyudharaj.com`) from any registrar.
2. In GitHub: **Settings → Pages → Custom domain**, type your domain, Save. GitHub adds a `CNAME` file for you.
3. At your registrar's DNS settings, add:
   - 4 **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - 1 **CNAME** record for `www` pointing to `<your-username>.github.io`
4. Back in **Settings → Pages**, tick **Enforce HTTPS** once it becomes available (can take up to a day).

## Track where leads come from

Add `?src=` to every link you share. The WhatsApp message you receive will end with "(via …)".

- Instagram bio: `https://yourdomain.com/?src=ig`
- TikTok: `?src=tiktok` · Threads: `?src=threads` · Clinic QR poster: `?src=clinic`
- A check link: `https://yourdomain.com/checks.html?src=ig#hospital`

## Before going live

- Add your photo to `images/levi.jpg`.
- In `index.html`, replace `[ADD YOUR COMPANY AND LIAM REGISTRATION]` and `[ADD LANGUAGES]`.
- Ask your agency to check the wording (company rules on agent websites and ads).
- Optional: paste your Meta Pixel / Google Analytics code where `index.html` says TRACKING.
