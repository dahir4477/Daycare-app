# 🚀 AWS EC2 Deployment Guide - CareNest Daycare Dashboard

## Complete Step-by-Step Deployment to AWS EC2

This guide will walk you through deploying the CareNest application to an AWS EC2 instance.

---

## 📋 Prerequisites

Before starting, ensure you have:
- ✅ AWS Account (free tier eligible)
- ✅ SSH client (PuTTY for Windows, or built-in Terminal for Mac/Linux)
- ✅ Domain name (optional, but recommended)
- ✅ Supabase project URL and keys

---

## 🎯 Deployment Overview

**Time Required**: 30-45 minutes  
**Cost**: ~$5-10/month (t2.small) or Free Tier (t2.micro for 12 months)

**What We'll Set Up**:
1. AWS EC2 Instance (Ubuntu)
2. Node.js 20.x
3. PM2 Process Manager
4. Nginx Reverse Proxy
5. SSL Certificate (Let's Encrypt)
6. Firewall Configuration

---

## PART 1: AWS EC2 INSTANCE SETUP

### Step 1: Sign in to AWS Console

1. Go to [https://aws.amazon.com/console/](https://aws.amazon.com/console/)
2. Sign in with your AWS account
3. Navigate to **EC2 Dashboard**

### Step 2: Launch EC2 Instance

#### 2.1 Click "Launch Instance"

#### 2.2 Configure Instance Settings

**Name and Tags**:
```
Name: carenest-production
```

**Application and OS Images (AMI)**:
```
Ubuntu Server 22.04 LTS (HVM), SSD Volume Type
Architecture: 64-bit (x86)
```

**Instance Type**:
```
Recommended: t2.small (2 vCPU, 2GB RAM) - $0.023/hour
Free Tier: t2.micro (1 vCPU, 1GB RAM) - Limited performance
Production: t2.medium or higher
```

**Key Pair (Login)**:
```
Create new key pair:
- Name: carenest-keypair
- Type: RSA
- Format: .pem (for Mac/Linux) or .ppk (for Windows/PuTTY)
```
⚠️ **IMPORTANT**: Download and save this key pair file securely. You cannot download it again!

**Network Settings**:
```
Create security group:
- Name: carenest-sg
- Description: Security group for CareNest application

Allow inbound traffic:
✅ SSH (port 22) - Your IP
✅ HTTP (port 80) - 0.0.0.0/0
✅ HTTPS (port 443) - 0.0.0.0/0
```

**Configure Storage**:
```
Root volume:
- Size: 20 GB (minimum)
- Volume type: gp3
```

#### 2.3 Launch Instance

Click **"Launch Instance"** and wait for the instance to start (2-3 minutes).

### Step 3: Get Instance Details

1. Go to **EC2 Dashboard** → **Instances**
2. Select your instance
3. Note the **Public IPv4 address** (e.g., 54.123.45.67)
4. Note the **Public IPv4 DNS** (e.g., ec2-54-123-45-67.compute-1.amazonaws.com)

---

## PART 2: CONNECT TO EC2 INSTANCE

### Option A: Using Windows (PuTTY)

#### Step 1: Convert Key Pair (if .pem file)
1. Download PuTTYgen
2. Load your .pem file
3. Save private key as .ppk

#### Step 2: Connect with PuTTY
```
Host Name: ubuntu@YOUR_EC2_PUBLIC_IP
Port: 22
Connection → SSH → Auth → Credentials: Browse and select your .ppk file
Click "Open"
```

### Option B: Using Mac/Linux/Windows Terminal

```bash
# Navigate to your key pair location
cd ~/Downloads

# Set correct permissions (first time only)
chmod 400 carenest-keypair.pem

# Connect to EC2
ssh -i carenest-keypair.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

Replace `YOUR_EC2_PUBLIC_IP` with your actual instance IP.

**First connection**: Type `yes` when asked to confirm.

You should see:
```
Welcome to Ubuntu 22.04.x LTS
ubuntu@ip-xxx-xxx-xxx-xxx:~$
```

---

## PART 3: SERVER CONFIGURATION

### Step 1: Update System

```bash
# Update package list
sudo apt update

# Upgrade all packages
sudo apt upgrade -y
```

### Step 2: Install Node.js 20.x

```bash
# Add NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -

# Install Node.js
sudo apt install -y nodejs

# Verify installation
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

### Step 3: Install PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Verify installation
pm2 --version
```

### Step 4: Install Nginx (Reverse Proxy)

```bash
# Install Nginx
sudo apt install -y nginx

# Start Nginx
sudo systemctl start nginx

# Enable Nginx to start on boot
sudo systemctl enable nginx

# Check status
sudo systemctl status nginx
```

### Step 5: Configure Firewall

```bash
# Allow SSH, HTTP, and HTTPS
sudo ufw allow 'OpenSSH'
sudo ufw allow 'Nginx Full'

# Enable firewall
sudo ufw --force enable

# Check status
sudo ufw status
```

---

## PART 4: DEPLOY APPLICATION

### Step 1: Clone or Upload Your Application

#### Option A: Upload from Local Machine

**From your local machine** (in a new terminal, not on EC2):

```bash
# Navigate to your project
cd c:\Daycare

# Create a production build
npm run build

# Create a deployment archive (excluding node_modules)
tar -czf carenest-app.tar.gz --exclude='node_modules' --exclude='.next' --exclude='.git' .

# Upload to EC2
scp -i path/to/carenest-keypair.pem carenest-app.tar.gz ubuntu@YOUR_EC2_PUBLIC_IP:~/
```

**On EC2**:

```bash
# Create application directory
sudo mkdir -p /var/www/carenest
sudo chown -R ubuntu:ubuntu /var/www/carenest

# Extract application
cd /var/www/carenest
tar -xzf ~/carenest-app.tar.gz
```

#### Option B: Git Clone (Recommended)

**On EC2**:

```bash
# Install git if not already installed
sudo apt install -y git

# Create application directory
sudo mkdir -p /var/www/carenest
sudo chown -R ubuntu:ubuntu /var/www/carenest

# Clone your repository (replace with your repo URL)
cd /var/www
git clone YOUR_GITHUB_REPO_URL carenest
cd carenest
```

### Step 2: Configure Environment Variables

```bash
# Create .env.local file
cd /var/www/carenest
nano .env.local
```

**Add your environment variables**:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here

# App Configuration
NEXT_PUBLIC_APP_URL=https://yourdomain.com
NODE_ENV=production
PORT=3000
```

Save: `Ctrl + X`, then `Y`, then `Enter`

### Step 3: Install Dependencies

```bash
cd /var/www/carenest

# Install production dependencies
npm install --production

# Or install all dependencies if you need dev tools
npm install
```

### Step 4: Build Application

```bash
# Build the Next.js application
npm run build
```

This will take 2-3 minutes. You should see:
```
✓ Compiled successfully
Route (app)
...
```

---

## PART 5: RUN APPLICATION WITH PM2

### Step 1: Start Application

```bash
cd /var/www/carenest

# Start with PM2
pm2 start npm --name "carenest" -- start

# Or use custom ecosystem file
pm2 start ecosystem.config.js
```

### Step 2: Configure PM2 Startup

```bash
# Generate startup script
pm2 startup

# This will output a command like:
# sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u ubuntu --hp /home/ubuntu

# Copy and run that command
# Then save PM2 configuration
pm2 save
```

### Step 3: Verify Application is Running

```bash
# Check PM2 status
pm2 status

# View logs
pm2 logs carenest

# Monitor in real-time
pm2 monit
```

---

## PART 6: CONFIGURE NGINX

### Step 1: Create Nginx Configuration

```bash
# Create new site configuration
sudo nano /etc/nginx/sites-available/carenest
```

**Add the following configuration**:

```nginx
server {
    listen 80;
    listen [::]:80;
    
    server_name YOUR_DOMAIN_OR_IP;
    
    # Increase client body size for file uploads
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
    
    # Static files caching
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
    
    # Health check endpoint
    location /health {
        access_log off;
        return 200 "healthy\n";
        add_header Content-Type text/plain;
    }
}
```

Replace `YOUR_DOMAIN_OR_IP` with your domain name or EC2 public IP.

Save: `Ctrl + X`, then `Y`, then `Enter`

### Step 2: Enable Site

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/carenest /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### Step 3: Verify Deployment

Open your browser and visit:
- `http://YOUR_EC2_PUBLIC_IP`
- `http://YOUR_DOMAIN` (if configured)

You should see your CareNest application! 🎉

---

## PART 7: SSL CERTIFICATE (HTTPS)

### Prerequisites
- Domain name pointing to your EC2 IP
- DNS propagation complete (check with `nslookup yourdomain.com`)

### Step 1: Install Certbot

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx
```

### Step 2: Obtain SSL Certificate

```bash
# Get certificate and auto-configure Nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Follow the prompts:
# 1. Enter email address
# 2. Agree to terms
# 3. Choose to redirect HTTP to HTTPS (recommended: 2)
```

### Step 3: Test Auto-Renewal

```bash
# Test renewal process
sudo certbot renew --dry-run
```

Certbot will automatically renew certificates before expiry.

### Step 4: Verify HTTPS

Visit `https://yourdomain.com` - you should see a padlock icon! 🔒

---

## PART 8: POST-DEPLOYMENT

### Step 1: Set Up Monitoring

```bash
# Install PM2 log rotate
pm2 install pm2-logrotate

# Configure log rotation
pm2 set pm2-logrotate:max_size 10M
pm2 set pm2-logrotate:retain 7
```

### Step 2: Useful PM2 Commands

```bash
# View logs
pm2 logs carenest
pm2 logs carenest --lines 100

# Restart application
pm2 restart carenest

# Stop application
pm2 stop carenest

# Delete application
pm2 delete carenest

# View metrics
pm2 monit

# List all processes
pm2 list

# Save current PM2 process list
pm2 save

# View PM2 startup script
pm2 startup
```

### Step 3: Database Backups (if using Supabase)

Supabase handles backups automatically. For additional protection:
- Enable Point-in-Time Recovery in Supabase Dashboard
- Schedule regular database exports
- Store backups in S3 or another location

---

## 🔧 TROUBLESHOOTING

### Issue: Application won't start

```bash
# Check PM2 logs
pm2 logs carenest

# Check if port 3000 is in use
sudo lsof -i :3000

# Restart PM2
pm2 restart carenest
```

### Issue: Nginx 502 Bad Gateway

```bash
# Check if application is running
pm2 status

# Check Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

### Issue: Can't connect to EC2

```bash
# Check security group rules in AWS Console
# Ensure port 22, 80, 443 are open

# Check SSH service
sudo systemctl status sshd
```

### Issue: SSL certificate issues

```bash
# Check certificate status
sudo certbot certificates

# Renew certificates manually
sudo certbot renew

# Restart Nginx
sudo systemctl restart nginx
```

---

## 📊 MONITORING & MAINTENANCE

### Daily Checks

```bash
# Check application status
pm2 status

# Check system resources
htop  # Install with: sudo apt install htop

# Check disk space
df -h

# Check memory usage
free -h
```

### Weekly Maintenance

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Clean up old logs
pm2 flush

# Restart application
pm2 restart carenest
```

### Monthly Tasks

- Review application logs
- Check SSL certificate expiry
- Review AWS billing
- Update Node.js/npm if needed
- Database maintenance (if applicable)

---

## 🔐 SECURITY BEST PRACTICES

### 1. Keep System Updated

```bash
# Enable automatic security updates
sudo apt install unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

### 2. Configure Firewall Properly

```bash
# Review firewall rules
sudo ufw status verbose

# Only allow necessary ports
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

### 3. Disable Root Login

```bash
sudo nano /etc/ssh/sshd_config

# Set:
PermitRootLogin no
PasswordAuthentication no

# Restart SSH
sudo systemctl restart sshd
```

### 4. Use Environment Variables

- Never commit .env files to Git
- Use AWS Secrets Manager for sensitive data
- Rotate credentials regularly

### 5. Enable AWS CloudWatch

- Set up CloudWatch alarms for CPU/Memory
- Monitor application logs
- Set billing alerts

---

## 📈 SCALING CONSIDERATIONS

### Horizontal Scaling

- Use AWS Load Balancer
- Deploy multiple EC2 instances
- Use Auto Scaling Groups

### Vertical Scaling

```bash
# To upgrade instance type:
# 1. Stop EC2 instance
# 2. Change instance type in AWS Console
# 3. Start instance
# No data loss - all data persists
```

### Performance Optimization

```bash
# Enable PM2 cluster mode
pm2 start npm --name "carenest" -i max -- start

# This creates one process per CPU core
```

---

## 💰 COST ESTIMATION

### Monthly Costs (Approximate)

| Resource | Type | Cost |
|----------|------|------|
| EC2 Instance | t2.micro | $0 (Free Tier) or $8.50 |
| EC2 Instance | t2.small | $17 |
| EC2 Instance | t2.medium | $34 |
| Storage (20GB) | EBS gp3 | $1.60 |
| Data Transfer | 1GB out/month | Free (first 100GB) |
| **Total** | t2.small + 20GB | **~$19/month** |

### Cost Optimization Tips

- Use t2.micro for development/testing (Free Tier eligible)
- Use Reserved Instances for 1-3 year commitments (up to 72% savings)
- Enable CloudWatch detailed monitoring only when needed
- Use S3 for static assets instead of EBS storage

---

## 🎯 DEPLOYMENT CHECKLIST

### Pre-Deployment
- [ ] AWS account created
- [ ] Domain name registered (optional)
- [ ] Supabase project set up
- [ ] Environment variables documented
- [ ] SSH key pair downloaded

### EC2 Setup
- [ ] EC2 instance launched
- [ ] Security group configured
- [ ] SSH connection established
- [ ] System packages updated

### Application Deployment
- [ ] Node.js installed
- [ ] PM2 installed
- [ ] Nginx installed
- [ ] Application uploaded/cloned
- [ ] Dependencies installed
- [ ] Environment variables configured
- [ ] Application built successfully

### Configuration
- [ ] PM2 startup configured
- [ ] Nginx configured
- [ ] Firewall rules set
- [ ] Application accessible via HTTP

### SSL & Security
- [ ] Domain DNS configured
- [ ] SSL certificate installed
- [ ] HTTPS working
- [ ] HTTP redirects to HTTPS
- [ ] Security headers configured

### Post-Deployment
- [ ] Monitoring set up
- [ ] Logs rotation configured
- [ ] Backup strategy in place
- [ ] Documentation updated
- [ ] Team notified

---

## 📞 SUPPORT

### Resources

- **Next.js Deployment**: [https://nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)
- **PM2 Documentation**: [https://pm2.keymetrics.io/docs/usage/quick-start/](https://pm2.keymetrics.io/docs/usage/quick-start/)
- **AWS EC2 Guide**: [https://docs.aws.amazon.com/ec2/](https://docs.aws.amazon.com/ec2/)
- **Nginx Documentation**: [https://nginx.org/en/docs/](https://nginx.org/en/docs/)

---

## 🎉 SUCCESS!

Your CareNest Daycare Dashboard is now deployed on AWS EC2!

**Next Steps**:
1. Share the URL with your team
2. Set up Supabase authentication
3. Configure database tables
4. Monitor application performance
5. Set up automated backups

---

**Deployed Application**: `https://yourdomain.com` or `http://YOUR_EC2_IP`

**Happy deploying!** 🚀
