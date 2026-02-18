# 🔧 Fix: 504 Gateway Timeout Error

## Problem
You're seeing "504 Gateway Time-out" from Nginx after deploying to EC2. This means Nginx cannot connect to your Next.js application on port 3000.

---

## STEP-BY-STEP FIX

### Step 1: Check if Application is Running

SSH into your EC2 instance and run:

```bash
pm2 status
```

**Expected output**: You should see `carenest` with status `online`

**If you see `stopped`, `errored`, or no process**: Your app isn't running!

---

### Step 2: Check Application Logs

```bash
pm2 logs carenest --lines 50
```

Look for errors. Common issues:
- Missing environment variables
- Build errors
- Port already in use
- Module not found errors

---

### Step 3: Check if Port 3000 is Accessible

```bash
# Check if anything is listening on port 3000
sudo lsof -i :3000

# If nothing shows up, the app isn't running on port 3000
```

Try accessing the app directly:

```bash
curl http://localhost:3000
```

**If this fails**: The application isn't running properly.

---

## SOLUTION 1: Restart the Application

```bash
cd /var/www/carenest

# Stop PM2 process
pm2 stop carenest
pm2 delete carenest

# Verify environment variables are set
cat .env.local

# Rebuild the application
npm run build

# Start fresh with PM2
pm2 start npm --name "carenest" -- start

# Check status
pm2 status

# Watch logs in real-time
pm2 logs carenest
```

---

## SOLUTION 2: Check Environment Variables

Your `.env.local` might be missing or incorrect.

```bash
cd /var/www/carenest

# Edit environment file
nano .env.local
```

**Ensure it has these variables**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
NEXT_PUBLIC_APP_URL=http://your-ec2-ip-or-domain
NODE_ENV=production
PORT=3000
```

**Important**: Replace with your actual values!

Save: `Ctrl + X`, `Y`, `Enter`

Then restart:

```bash
pm2 restart carenest
```

---

## SOLUTION 3: Increase Nginx Timeout

The application might be taking too long to respond. Increase Nginx timeout:

```bash
sudo nano /etc/nginx/sites-available/carenest
```

**Add these lines inside the `location /` block**:

```nginx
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
    
    # Add these timeout settings
    proxy_read_timeout 300s;
    proxy_connect_timeout 75s;
    proxy_send_timeout 300s;
}
```

Save and restart Nginx:

```bash
sudo nginx -t
sudo systemctl restart nginx
```

---

## SOLUTION 4: Check if Build Completed Successfully

```bash
cd /var/www/carenest

# Check if .next folder exists and has content
ls -la .next/

# If missing or empty, rebuild
npm run build
```

Wait for build to complete (2-3 minutes), then:

```bash
pm2 restart carenest
```

---

## SOLUTION 5: Check Nginx Configuration

Verify Nginx is pointing to the correct port:

```bash
sudo nano /etc/nginx/sites-available/carenest
```

**Ensure the `proxy_pass` line says**:

```nginx
proxy_pass http://localhost:3000;
```

NOT `http://127.0.0.1:3000` or any other IP/port.

Test and restart:

```bash
sudo nginx -t
sudo systemctl restart nginx
```

---

## SOLUTION 6: Start Application Manually (Test)

Let's start the app manually to see any errors:

```bash
cd /var/www/carenest

# Stop PM2 version
pm2 stop carenest

# Start manually
npm start
```

**Watch the output**:
- Does it say "Ready on http://localhost:3000"?
- Are there any errors?
- Does it start successfully?

If it works, press `Ctrl + C` and restart with PM2:

```bash
pm2 start npm --name "carenest" -- start
pm2 save
```

---

## SOLUTION 7: Check System Resources

Your server might be out of memory:

```bash
# Check memory
free -h

# Check disk space
df -h

# If low on memory or disk, clean up
pm2 flush
sudo apt clean
```

If using t2.micro and out of memory, consider upgrading to t2.small.

---

## COMPLETE RESET (If Nothing Works)

```bash
cd /var/www/carenest

# Stop and delete PM2 process
pm2 stop carenest
pm2 delete carenest

# Delete build files
rm -rf .next
rm -rf node_modules

# Reinstall dependencies
npm install

# Rebuild
npm run build

# Start fresh
pm2 start npm --name "carenest" -- start

# Configure startup
pm2 startup
# Run the command PM2 outputs
pm2 save

# Check status
pm2 status
pm2 logs carenest
```

---

## VERIFICATION STEPS

After applying fixes, verify:

### 1. Check PM2 Status
```bash
pm2 status
# Should show "online" in green
```

### 2. Check Logs
```bash
pm2 logs carenest --lines 20
# Should NOT show errors
```

### 3. Test Direct Access
```bash
curl http://localhost:3000
# Should return HTML
```

### 4. Test Nginx
```bash
curl http://localhost
# Should return HTML (not 504)
```

### 5. Test in Browser
Open your EC2 public IP in browser - should load the app!

---

## MOST COMMON CAUSES & FIXES

### 1. App Not Running (90% of cases)
**Fix**: `pm2 restart carenest`

### 2. Missing Environment Variables
**Fix**: Check `.env.local` has all required variables

### 3. Build Failed
**Fix**: Run `npm run build` and check for errors

### 4. Port 3000 Already in Use
**Fix**: 
```bash
sudo lsof -i :3000
sudo kill -9 <PID>
pm2 restart carenest
```

### 5. Out of Memory (t2.micro)
**Fix**: Upgrade to t2.small or add swap space

---

## DEBUGGING COMMANDS

Use these to diagnose issues:

```bash
# Application status
pm2 status
pm2 info carenest

# Recent logs
pm2 logs carenest --lines 100

# Real-time logs
pm2 logs carenest

# Nginx status
sudo systemctl status nginx

# Nginx error logs
sudo tail -f /var/log/nginx/error.log

# Check if port 3000 is listening
sudo netstat -tulpn | grep 3000

# Test application directly
curl -v http://localhost:3000

# System resources
free -h
df -h
top
```

---

## QUICK FIX (Try This First)

```bash
# SSH to EC2
ssh -i your-key.pem ubuntu@YOUR_EC2_IP

# Go to app directory
cd /var/www/carenest

# Check environment file exists
ls -la .env.local

# Restart everything
pm2 restart carenest
sudo systemctl restart nginx

# Check status
pm2 status
pm2 logs carenest --lines 20
```

**If you see errors in logs, that's your clue!**

---

## STILL NOT WORKING?

### Get Detailed Diagnostics

Run this diagnostic script:

```bash
echo "=== PM2 Status ==="
pm2 status

echo -e "\n=== PM2 Logs ==="
pm2 logs carenest --lines 30 --nostream

echo -e "\n=== Port 3000 Check ==="
sudo lsof -i :3000

echo -e "\n=== Environment Check ==="
cd /var/www/carenest && ls -la .env.local

echo -e "\n=== Build Check ==="
ls -la .next/

echo -e "\n=== Nginx Status ==="
sudo systemctl status nginx

echo -e "\n=== Nginx Config Test ==="
sudo nginx -t

echo -e "\n=== Disk Space ==="
df -h

echo -e "\n=== Memory ==="
free -h
```

**Copy the output and analyze each section for errors.**

---

## CONTACT FOR HELP

If still stuck, check:
1. PM2 logs for specific error messages
2. Nginx error logs: `sudo tail -f /var/log/nginx/error.log`
3. Application is actually built: `ls -la /var/www/carenest/.next`
4. Environment variables are correct

**Most likely issue**: Application isn't running. Check PM2 logs!

---

## Success Indicators

You've fixed it when:
- ✅ `pm2 status` shows "online" (green)
- ✅ `pm2 logs` shows no errors
- ✅ `curl http://localhost:3000` returns HTML
- ✅ Browser shows your application (not 504)

---

**Next Steps**: Once working, run `pm2 save` to persist the configuration!
