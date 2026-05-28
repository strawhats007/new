# OtakuVaultBD — Deployment Guide

**Stack:** Next.js 16 · TypeScript · Tailwind v4 · Supabase · Hostinger VPS

---

## Prerequisites

- Hostinger VPS running Ubuntu 22.04
- Domain name pointed to VPS IP
- GitHub repository with the project
- Supabase project (already set up)

---

## Server Setup

Full reference script at `docs/server-setup.sh`. Run commands in order on a fresh VPS.

### 1. System Update & Packages

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl nginx certbot python3-certbot-nginx
```

### 2. Node.js 20 LTS

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v   # confirm 20.x
```

### 3. PM2

```bash
sudo npm install -g pm2
```

### 4. Clone & Build

```bash
git clone https://github.com/YOUR_REPO/YOUR_PROJECT.git /var/www/app
cd /var/www/app
npm ci --production=false
```

### 5. Environment Variables

```bash
nano /var/www/app/.env.production
```

Paste these (fill real values):

```env
NEXT_PUBLIC_SUPABASE_URL=https://gigoazyrxoczgfrbetgz.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_anon_key>
SUPABASE_SERVICE_ROLE_KEY=<your_service_role_key>
```

### 6. Build

```bash
npm run build
```

### 7. PM2 Start

```bash
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup   # copy-paste and run the printed command
```

### 8. Nginx

```bash
sudo cp docs/nginx.conf /etc/nginx/sites-available/app
sudo ln -sf /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 9. SSL

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo systemctl reload nginx
```

---

## GitHub Actions SSH Setup

### Generate SSH Key on VPS

```bash
ssh-keygen -t ed25519 -C "github-actions" -f ~/.ssh/github_actions -N ""
```

### Authorize the Key

```bash
cat ~/.ssh/github_actions.pub >> ~/.ssh/authorized_keys
chmod 600 ~/.ssh/authorized_keys
```

### Add Secrets to GitHub

1. **VPS_SSH_KEY** — Run `cat ~/.ssh/github_actions` and paste the **private key** output as a GitHub Actions secret
2. **VPS_HOST** — Your server IP address
3. **VPS_USER** — Your SSH username (run `whoami` on VPS)

### GitHub Actions Workflow

The workflow at `.github/workflows/deploy.yml` references:

```yaml
- name: Deploy via SSH
  uses: appleboy/ssh-action@v1.0.0
  with:
    host: ${{ secrets.VPS_HOST }}
    username: ${{ secrets.VPS_USER }}
    key: ${{ secrets.VPS_SSH_KEY }}
    script: |
      cd /var/www/app
      git pull origin main
      npm ci --production=false
      npm run build
      pm2 restart otakuvaultbd
```

Make sure `pm2 restart otakuvaultbd` matches the app name in `ecosystem.config.js`.

---

## Supabase Post-Deploy Config

After the site is live, configure these in the Supabase Dashboard:

### Authentication → URL Configuration

| Setting | Value |
|---------|-------|
| Site URL | `https://yourdomain.com` |
| Redirect URLs | Add `https://yourdomain.com/auth/callback` |

### Authentication → Email Templates

Confirm the confirmation link template uses:

```
{{ .SiteURL }}/auth/callback?code={{ .Token }}
```

### API → CORS

Add `https://yourdomain.com` to the allowed origins list.

---

## Post-Deploy Smoke Tests

Run these in order after the site is live:

| # | Test | Expected Result |
|---|------|-----------------|
| 1 | `https://yourdomain.com` | Home page loads without errors |
| 2 | `https://yourdomain.com/api/health` | Returns HTTP 200 |
| 3 | Register new account | Confirmation email arrives → click link → `/profile` loads |
| 4 | Login → Add items to cart → Refresh page | Cart items persist after refresh |
| 5 | Place an order | Order appears in Supabase `orders` table → cart clears |
| 6 | Apply discount code at checkout | Discount appears in order summary |
| 7 | Visit `/admin` | Redirects to `/login` if not admin |
| 8 | Browser console | Zero errors or warnings |

---

## Update After Deployment

After going live, update these values across the project:

1. `docs/nginx.conf` — replace `yourdomain.com` with actual domain
2. `docs/server-setup.sh` — replace `YOUR_REPO`/`YOUR_PROJECT` and `yourdomain.com`
3. `.github/workflows/deploy.yml` — if it exists, verify paths
4. `ecosystem.config.js` — verify app name if needed
