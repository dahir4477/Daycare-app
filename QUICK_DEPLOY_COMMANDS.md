# 🚀 Quick Deploy Commands - AWS EC2

## Copy-Paste Commands for Fast Deployment

This file contains all commands in order for quick deployment.

---

## 📋 SETUP INFORMATION

**Before starting, note these values:**
```
EC2 Public IP: _________________
Domain Name: ___________________
Key Pair File: _________________
```

---

## STEP 1: CONNECT TO EC2

### Windows (PuTTY)
```
Use PuTTY with your .ppk key file
Host: ubuntu@YOUR_EC2_IP
Port: 22
```

### Mac/Linux/Windows Terminal
```bash
chmod 400 carenest-keypair.pem
ssh -i carenest-keypair.pem ubuntu@YOUR_EC2_IP
```

---

## STEP 2: UPDATE SYSTEM & INSTALL SOFTWARE

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20.x
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify Node.js
node --version
npm --version

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Install Git
sudo apt install -y git

# Configure Firewall
sudo ufw allow 'OpenSSH'
sudo ufw allow 'Nginx Full'
sudo ufw --force enable
```

---

## STEP 3: DEPLOY APPLICATION

### Option A: Upload from Local Machine

**On your local machine** (new terminal):
```bash
cd c:\Daycare
npm run build
tar -czf carenest-app.tar.gz --exclude='node_modules' --exclude='.next' --exclude='.git' .
scp -i path/to/carenest-keypair.pem carenest-app.tar.gz ubuntu@YOUR_EC2_IP:~/
```

**On EC2**:
```bash
sudo mkdir -p /var/www/carenest
sudo chown -R ubuntu:ubuntu /var/www/carenest
cd /var/www/carenest
tar -xzf ~/carenest-app.tar.gz
```

### Option B: Git Clone (if using GitHub)

```bash
sudo mkdir -p /var/www/carenest
sudo chown -R ubuntu:ubuntu /var/www/carenest
cd /var/www
git clone YOUR_GITHUB_REPO_URL carenest
cd carenest
```

---

## STEP 4: CONFIGURE APPLICATION

```bash
cd /var/www/carenest

# Create environment file
cat > .env.local << 'EOF'
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production
PORT=3000
EOF

# Install dependencies
npm install

# Build application
npm run build
```

---

## STEP 5: START WITH PM2

```bash
cd /var/www/carenest

# Start application
pm2 start npm --name "carenest" -- start

# Configure startup
pm2 startup

# Copy and run the command PM2 outputs, then:
pm2 save

# Check status
pm2 status
pm2 logs carenest
```

---

## STEP 6: CONFIGURE NGINX

```bash
# Create Nginx configuration
sudo cat > /etc/nginx/sites-available/carenest << 'EOF'
server {
    listen 80;
    listen [::]:80;
    
    server_name YOUR_DOMAIN_OR_IP;
    
    client_max_body_size 50M;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 300s;
        proxy_connect_timeout 75s;
    }
    
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/carenest /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default

# Test and reload
sudo nginx -t
sudo systemctl reload nginx
```

**✅ Your app is now live at `http://YOUR_EC2_IP`**

---

## STEP 7: SSL CERTIFICATE (HTTPS)

**Only after DNS is pointing to your EC2 IP:**

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Follow prompts and choose redirect HTTP to HTTPS

# Test auto-renewal
sudo certbot renew --dry-run
```

**✅ Your app is now live at `https://yourdomain.com`**

---

## USEFUL COMMANDS

### PM2 Commands
```bash
pm2 list                    # List all processes
pm2 status                  # Show status
pm2 logs carenest          # View logs
pm2 logs carenest --lines 100  # View last 100 lines
pm2 restart carenest       # Restart app
pm2 stop carenest          # Stop app
pm2 delete carenest        # Remove app
pm2 monit                  # Monitor in real-time
pm2 save                   # Save current list
```

### Nginx Commands
```bash
sudo nginx -t              # Test configuration
sudo systemctl restart nginx   # Restart Nginx
sudo systemctl status nginx    # Check status
sudo tail -f /var/log/nginx/error.log  # View error logs
```

### System Commands
```bash
df -h                      # Check disk space
free -h                    # Check memory
htop                       # Monitor resources (install: sudo apt install htop)
sudo ufw status           # Check firewall
```

### Application Updates
```bash
cd /var/www/carenest
git pull                   # Pull latest changes (if using Git)
npm install               # Install new dependencies
npm run build            # Rebuild application
pm2 restart carenest     # Restart app
```

---

## TROUBLESHOOTING

### App not starting?
```bash
pm2 logs carenest         # Check logs
pm2 restart carenest      # Restart app
sudo lsof -i :3000       # Check if port is in use
```

### Nginx 502 error?
```bash
pm2 status                # Is app running?
sudo nginx -t             # Test Nginx config
sudo systemctl restart nginx  # Restart Nginx
sudo tail -f /var/log/nginx/error.log  # Check errors
```

### Can't connect via SSH?
```bash
# Check security group in AWS Console
# Ensure port 22 is open to your IP
```

---

## DEPLOYMENT CHECKLIST

- [ ] EC2 instance launched
- [ ] SSH connection established
- [ ] System updated
- [ ] Node.js installed
- [ ] PM2 installed
- [ ] Nginx installed
- [ ] Application deployed
- [ ] Environment variables set
- [ ] Application built
- [ ] PM2 running app
- [ ] Nginx configured
- [ ] HTTP working
- [ ] SSL configured (if domain)
- [ ] HTTPS working (if domain)

---

## NEXT STEPS

1. **Test your application**: Visit `http://YOUR_EC2_IP`
2. **Set up Supabase**: Add users and database tables
3. **Configure monitoring**: Set up CloudWatch or PM2 monitoring
4. **Enable backups**: Set up automated backups
5. **Update DNS**: Point your domain to EC2 IP
6. **Enable SSL**: Install Let's Encrypt certificate

---

## SUPPORT

- **Full Guide**: See `AWS_EC2_DEPLOYMENT.md`
- **Application Docs**: See `README.md`
- **AWS Support**: [AWS Console](https://console.aws.amazon.com)

---

**Deployment complete!** 🚀

Your CareNest application is now running on AWS EC2!
