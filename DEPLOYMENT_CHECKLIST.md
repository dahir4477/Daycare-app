# 🚀 AWS EC2 Deployment Checklist

## Pre-Deployment Checklist

### AWS Account Setup
- [ ] AWS account created and verified
- [ ] Payment method added
- [ ] IAM user created (optional but recommended)
- [ ] AWS Console access confirmed

### Domain & DNS (Optional)
- [ ] Domain name purchased
- [ ] DNS provider access confirmed
- [ ] A record ready to point to EC2 IP

### Application Preparation
- [ ] Application tested locally
- [ ] Environment variables documented
- [ ] Supabase project created
- [ ] Supabase URL and keys obtained
- [ ] `.env.local` template ready

---

## EC2 Instance Setup Checklist

### Instance Launch
- [ ] EC2 Dashboard accessed
- [ ] Instance launched (Ubuntu 22.04 LTS)
- [ ] Instance type selected (t2.micro/t2.small/t2.medium)
- [ ] Key pair created and downloaded
- [ ] Key pair file saved securely
- [ ] Security group created
- [ ] Inbound rules configured:
  - [ ] SSH (port 22) from your IP
  - [ ] HTTP (port 80) from anywhere
  - [ ] HTTPS (port 443) from anywhere
- [ ] Storage configured (20GB minimum)
- [ ] Instance launched successfully
- [ ] Public IP address noted
- [ ] Public DNS noted

### SSH Connection
- [ ] SSH key permissions set (`chmod 400`)
- [ ] SSH connection established
- [ ] Ubuntu welcome message seen
- [ ] Connection stable

---

## Server Configuration Checklist

### System Updates
- [ ] `sudo apt update` completed
- [ ] `sudo apt upgrade -y` completed
- [ ] System rebooted if kernel updated

### Software Installation
- [ ] Node.js 20.x installed
- [ ] Node.js version verified (`node --version`)
- [ ] npm version verified (`npm --version`)
- [ ] PM2 installed globally
- [ ] PM2 version verified
- [ ] Nginx installed
- [ ] Nginx started and enabled
- [ ] Nginx status verified
- [ ] Git installed (if using Git deployment)

### Firewall Configuration
- [ ] UFW SSH rule added
- [ ] UFW Nginx rules added
- [ ] UFW enabled
- [ ] UFW status checked and verified

---

## Application Deployment Checklist

### Application Files
- [ ] Application directory created (`/var/www/carenest`)
- [ ] Directory permissions set correctly
- [ ] Application files uploaded/cloned
- [ ] All files present and verified

### Environment Configuration
- [ ] `.env.local` file created
- [ ] Supabase URL added
- [ ] Supabase anon key added
- [ ] App URL configured
- [ ] NODE_ENV set to production
- [ ] PORT set to 3000
- [ ] All required environment variables set

### Dependencies & Build
- [ ] `npm install` completed successfully
- [ ] No installation errors
- [ ] `npm run build` completed successfully
- [ ] Build output verified
- [ ] `.next` directory created
- [ ] No build errors

---

## PM2 Process Manager Checklist

### PM2 Setup
- [ ] Application started with PM2
- [ ] PM2 status shows "online"
- [ ] Application accessible on port 3000
- [ ] PM2 startup command generated
- [ ] Startup command executed with sudo
- [ ] PM2 configuration saved
- [ ] PM2 list verified
- [ ] Logs reviewed for errors

### PM2 Verification
- [ ] `pm2 status` shows green "online"
- [ ] `pm2 logs` shows no errors
- [ ] Application responds to `curl http://localhost:3000`
- [ ] Restart test successful (`pm2 restart carenest`)
- [ ] Auto-restart on failure verified

---

## Nginx Configuration Checklist

### Nginx Setup
- [ ] Nginx config file created
- [ ] Server name configured (domain or IP)
- [ ] Proxy pass configured to port 3000
- [ ] Proxy headers configured
- [ ] Static files caching configured
- [ ] Client max body size set
- [ ] Symbolic link created to sites-enabled
- [ ] Default site removed
- [ ] Nginx config tested (`sudo nginx -t`)
- [ ] No syntax errors
- [ ] Nginx reloaded

### HTTP Access
- [ ] Application accessible via HTTP
- [ ] Browser shows application correctly
- [ ] All pages load correctly
- [ ] Static assets load correctly
- [ ] No console errors in browser
- [ ] Dashboard loads successfully
- [ ] Login page loads successfully

---

## SSL Certificate Checklist (HTTPS)

### DNS Configuration
- [ ] Domain A record created
- [ ] A record points to EC2 public IP
- [ ] DNS propagation complete
- [ ] Domain resolves correctly (`nslookup`)
- [ ] Domain accessible via HTTP

### SSL Installation
- [ ] Certbot installed
- [ ] Python3-certbot-nginx installed
- [ ] SSL certificate requested
- [ ] Email address provided
- [ ] Terms accepted
- [ ] HTTP to HTTPS redirect configured
- [ ] Certificate obtained successfully
- [ ] Nginx auto-configured by Certbot

### HTTPS Verification
- [ ] HTTPS accessible (`https://yourdomain.com`)
- [ ] Padlock icon shows in browser
- [ ] Certificate valid and trusted
- [ ] HTTP redirects to HTTPS
- [ ] All pages load via HTTPS
- [ ] No mixed content warnings
- [ ] Certificate auto-renewal tested

---

## Post-Deployment Checklist

### Monitoring Setup
- [ ] PM2 log rotation installed
- [ ] Log rotation configured
- [ ] Max log size set
- [ ] Log retention period set
- [ ] Logs directory created
- [ ] Logs accessible

### Security Hardening
- [ ] Automatic security updates enabled
- [ ] Firewall rules reviewed
- [ ] Only necessary ports open
- [ ] Root login disabled (optional)
- [ ] Password authentication disabled
- [ ] Fail2ban installed (optional)

### Application Testing
- [ ] Homepage loads correctly
- [ ] Dashboard accessible
- [ ] Login functionality tested
- [ ] All navigation links work
- [ ] Registration modal opens
- [ ] Forms work correctly
- [ ] Charts display correctly
- [ ] Responsive design verified (mobile/tablet)
- [ ] No console errors
- [ ] No 404 errors

### Performance Verification
- [ ] Page load time acceptable (<3 seconds)
- [ ] Images load quickly
- [ ] API responses fast
- [ ] No memory leaks
- [ ] CPU usage normal
- [ ] Disk space sufficient

---

## Documentation Checklist

### Information Recorded
- [ ] EC2 instance ID noted
- [ ] Public IP address documented
- [ ] Public DNS documented
- [ ] Domain name documented (if applicable)
- [ ] SSH key location documented
- [ ] Security group ID noted
- [ ] Supabase project URL saved
- [ ] Environment variables backed up
- [ ] Nginx config backed up
- [ ] PM2 ecosystem config saved

### Team Communication
- [ ] Deployment announced to team
- [ ] URLs shared with stakeholders
- [ ] Credentials shared securely
- [ ] Documentation updated
- [ ] Access instructions provided

---

## Maintenance & Monitoring Checklist

### Daily Tasks
- [ ] Check PM2 status
- [ ] Review application logs
- [ ] Monitor system resources
- [ ] Check disk space
- [ ] Verify application accessibility

### Weekly Tasks
- [ ] Update system packages
- [ ] Review error logs
- [ ] Check SSL certificate expiry
- [ ] Restart application (optional)
- [ ] Clean old logs

### Monthly Tasks
- [ ] Review AWS billing
- [ ] Security audit
- [ ] Performance review
- [ ] Backup verification
- [ ] Update Node.js/npm if needed
- [ ] Database maintenance (if applicable)

---

## Backup & Recovery Checklist

### Backup Setup
- [ ] Application code backed up (Git)
- [ ] Environment variables backed up
- [ ] Nginx configuration backed up
- [ ] PM2 configuration backed up
- [ ] Database backup strategy defined
- [ ] Automated backups scheduled

### Recovery Plan
- [ ] Recovery procedure documented
- [ ] Backup restoration tested
- [ ] Rollback procedure defined
- [ ] Emergency contacts documented

---

## Scaling Checklist (Future)

### When to Scale
- [ ] Traffic metrics reviewed
- [ ] Response time monitored
- [ ] CPU/Memory usage tracked
- [ ] Scaling triggers defined

### Scaling Options
- [ ] Vertical scaling plan (upgrade instance type)
- [ ] Horizontal scaling plan (multiple instances)
- [ ] Load balancer configuration (if needed)
- [ ] Auto-scaling group setup (if needed)
- [ ] Database scaling plan
- [ ] CDN integration (CloudFront)

---

## Final Verification

### Application Status
- [ ] ✅ Application deployed successfully
- [ ] ✅ HTTP accessible
- [ ] ✅ HTTPS accessible (if domain configured)
- [ ] ✅ All features working
- [ ] ✅ No errors in logs
- [ ] ✅ Performance acceptable
- [ ] ✅ Security measures in place
- [ ] ✅ Monitoring configured
- [ ] ✅ Backups scheduled
- [ ] ✅ Documentation complete

### Sign-Off
- [ ] Deployment completed by: _______________
- [ ] Date: _______________
- [ ] Time: _______________
- [ ] Version deployed: _______________
- [ ] Approved by: _______________

---

## 🎉 Deployment Complete!

**Application URL**: _______________  
**Deployment Date**: _______________  
**Deployed By**: _______________

**Next Steps**:
1. Monitor application for 24 hours
2. Set up Supabase authentication
3. Configure database tables
4. Add initial data
5. Train users
6. Announce to users

---

## Emergency Contacts

**Developer**: _______________  
**AWS Support**: https://console.aws.amazon.com/support/  
**Supabase Support**: https://supabase.com/dashboard/support  

---

**Checklist Version**: 1.0  
**Last Updated**: February 2026
