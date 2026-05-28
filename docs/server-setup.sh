#!/usr/bin/env bash
# ========================================================
# OtakuVaultBD — Hostinger VPS Server Setup
# Run these commands in order on a fresh Ubuntu 22.04 VPS
# ========================================================

set -e

# ──────────────────────────────
# 1a. System update & packages
# ──────────────────────────────
sudo apt update && sudo apt upgrade -y
sudo apt install -y git curl nginx certbot python3-certbot-nginx

# ──────────────────────────────
# 1b. Node.js 20 LTS (NodeSource)
# ──────────────────────────────
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
echo "Node version: $(node -v)"
echo "npm version: $(npm -v)"

# ──────────────────────────────
# 1c. PM2 globally
# ──────────────────────────────
sudo npm install -g pm2

# ──────────────────────────────
# 1d. Clone repo
# ──────────────────────────────
git clone https://github.com/YOUR_REPO/YOUR_PROJECT.git /var/www/app
cd /var/www/app

# ──────────────────────────────
# 1e. Install dependencies
# ──────────────────────────────
npm ci --production=false

# ──────────────────────────────
# 1f. Environment variables
# ──────────────────────────────
# Create .env.production (fill values manually — NEVER commit)
# Required keys:
#   NEXT_PUBLIC_SUPABASE_URL=https://gigoazyrxoczgfrbetgz.supabase.co
#   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your_anon_key>
#   SUPABASE_SERVICE_ROLE_KEY=<your_service_role_key>
#
# Create the file:
#   nano /var/www/app/.env.production
# Then paste all key=value pairs.

# ──────────────────────────────
# 1g. Build
# ──────────────────────────────
npm run build

# ──────────────────────────────
# 1h. Start with PM2
# ──────────────────────────────
pm2 start ecosystem.config.js --env production
pm2 save
pm2 startup
# ^^ pm2 startup prints a sudo command — copy-paste and run it

# ──────────────────────────────
# 1i. Nginx
# ──────────────────────────────
sudo cp docs/nginx.conf /etc/nginx/sites-available/app
sudo ln -sf /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# ──────────────────────────────
# 1j. SSL (Let's Encrypt)
# ──────────────────────────────
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
sudo systemctl reload nginx

echo ""
echo "=== Setup complete ==="
echo "Site should be live at https://yourdomain.com"
