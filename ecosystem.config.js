# 🔐 PM2 Ecosystem Configuration File

# Save this as ecosystem.config.js in /var/www/carenest

module.exports = {
  apps: [
    {
      name: 'carenest',
      script: 'npm',
      args: 'start',
      cwd: '/var/www/carenest',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000
      },
      error_file: '/var/log/carenest/error.log',
      out_file: '/var/log/carenest/out.log',
      log_file: '/var/log/carenest/combined.log',
      time: true
    }
  ]
};
