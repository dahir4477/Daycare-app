# 📋 AWS EC2 Deployment - Quick Reference Card

**Print this page for easy reference during deployment**

---

## 🎯 ESSENTIAL INFORMATION

### Fill in before starting:

```
AWS Region: _____________________
EC2 Instance ID: _____________________
EC2 Public IP: _____________________
EC2 Public DNS: _____________________
Domain Name: _____________________
SSH Key File: _____________________
Supabase URL: _____________________
Supabase Key: _____________________
```

---

## 🚀 DEPLOYMENT STEPS (High-Level)

1. ✅ Launch EC2 instance (Ubuntu 22.04)
2. ✅ Configure security group (ports 22, 80, 443)
3. ✅ Download SSH key pair
4. ✅ Connect via SSH
5. ✅ Update system & install software
6. ✅ Deploy application
7. ✅ Configure environment variables
8. ✅ Build application
9. ✅ Start with PM2
10. ✅ Configure Nginx
11. ✅ Install SSL certificate
12. ✅ Test and verify

---

## 💻 MOST USED COMMANDS

### SSH Connection
```bash
ssh -i carenest-keypair.pem ubuntu@YOUR_EC2_IP
```

### PM2 Commands
```bash
pm2 status              # Check status
pm2 logs carenest      # View logs
pm2 restart carenest   # Restart app
pm2 monit              # Monitor resources
```

### Nginx Commands
```bash
sudo nginx -t                    # Test config
sudo systemctl restart nginx     # Restart
sudo systemctl status nginx      # Check status
```

### System Commands
```bash
df -h                  # Disk space
free -h                # Memory
htop                   # Resources
sudo ufw status        # Firewall
```

---

## 🔧 COMMON ISSUES & FIXES

### App Not Starting
```bash
pm2 logs carenest          # Check errors
pm2 restart carenest       # Restart
cd /var/www/carenest
npm run build              # Rebuild
```

### 502 Bad Gateway
```bash
pm2 status                 # Is app running?
pm2 restart carenest       # Restart app
sudo systemctl restart nginx  # Restart Nginx
```

### SSL Issues
```bash
sudo certbot renew         # Renew certificate
sudo systemctl restart nginx  # Restart Nginx
```

### Out of Disk Space
```bash
df -h                      # Check space
pm2 flush                  # Clear PM2 logs
sudo apt clean             # Clean apt cache
```

---

## 📁 IMPORTANT FILE LOCATIONS

### Application
```
/var/www/carenest/              # Application root
/var/www/carenest/.env.local    # Environment variables
/var/www/carenest/.next/        # Built files
```

### Configuration
```
/etc/nginx/sites-available/carenest  # Nginx config
/var/www/carenest/ecosystem.config.js  # PM2 config
```

### Logs
```
/var/log/nginx/access.log       # Nginx access
/var/log/nginx/error.log        # Nginx errors
~/.pm2/logs/                    # PM2 logs
```

---

## 🔐 SECURITY PORTS

```
Port 22:  SSH (Your IP only)
Port 80:  HTTP (All traffic)
Port 443: HTTPS (All traffic)
Port 3000: Application (localhost only)
```

---

## 📊 PERFORMANCE BENCHMARKS

### Expected Metrics
```
First Load:        < 3 seconds
Subsequent Loads:  < 1 second
CPU Usage:         < 50% average
Memory Usage:      < 80%
Disk Space:        > 20% free
```

---

## 🆘 EMERGENCY CONTACTS

```
AWS Support: https://console.aws.amazon.com/support/
Supabase Support: https://supabase.com/dashboard/support
Application Support: See README.md
```

---

## ✅ VERIFICATION CHECKLIST

After deployment, verify:

- [ ] Can access via HTTP
- [ ] Can access via HTTPS (if domain)
- [ ] Login page loads
- [ ] Dashboard loads
- [ ] No console errors
- [ ] PM2 shows "online"
- [ ] Nginx running
- [ ] SSL certificate valid
- [ ] Firewall configured

---

## 🔄 UPDATE PROCEDURE

```bash
ssh -i key.pem ubuntu@EC2_IP
cd /var/www/carenest
git pull  # or upload new files
npm install
npm run build
pm2 restart carenest
```

---

## 💰 COST REMINDER

```
t2.micro:  $0/month (Free Tier)
t2.small:  ~$17/month
t2.medium: ~$34/month
+ $1.60/month for 20GB storage
```

---

## 📞 QUICK HELP

**Can't SSH?**
- Check security group (port 22 open?)
- Verify key file path
- Check instance is running

**App won't start?**
- Check environment variables
- Review PM2 logs
- Verify build completed

**Nginx error?**
- Test config: `sudo nginx -t`
- Check app is running on port 3000
- Review Nginx error logs

---

## 🎯 SUCCESS INDICATORS

You're done when:
1. ✅ App accessible in browser
2. ✅ PM2 status shows "online"
3. ✅ No errors in logs
4. ✅ All features work
5. ✅ SSL shows padlock (if domain)

---

## 📚 FULL DOCUMENTATION

```
AWS_EC2_DEPLOYMENT.md      - Full guide
QUICK_DEPLOY_COMMANDS.md   - All commands
DEPLOYMENT_CHECKLIST.md    - Track progress
DEPLOYMENT_DOCS_INDEX.md   - Documentation index
```

---

## 🎉 DEPLOYMENT COMPLETE!

**Application URL**: ___________________________

**Deployed By**: ___________________________

**Date**: ___________________________

**Notes**: 
_____________________________________________
_____________________________________________
_____________________________________________

---

**Version**: 1.0 | **Updated**: Feb 2026 | **For**: CareNest Daycare Dashboard
