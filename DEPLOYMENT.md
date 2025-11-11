# Deployment Guide

## 🚀 Deploying to Hugging Face Spaces

### Quick Deploy (2 minutes)

1. **Create a new Space**
   - Go to https://huggingface.co/new-space
   - Name: `mindful-journal` (or your preferred name)
   - License: MIT
   - SDK: **Docker**
   - Hardware: CPU Basic (free tier works perfectly!)
   - Click "Create Space"

2. **Clone and push**
   \`\`\`bash
   # Clone your new Space
   git clone https://huggingface.co/spaces/YOUR_USERNAME/mindful-journal
   cd mindful-journal
   
   # Add this GitHub repo as a remote
   git remote add github https://github.com/sachinjain2000/mindful-journal.git
   
   # Pull the code
   git pull github master --allow-unrelated-histories
   
   # Push to Hugging Face
   git push origin master
   \`\`\`

3. **Configure environment variables** (in Space Settings)
   - `DATABASE_URL`: Your MySQL/TiDB connection string
   - `JWT_SECRET`: A random secret key for sessions
   - Other OAuth variables if using custom auth

4. **Wait for build** (5-10 minutes for first build)
   - The Space will automatically build the Docker image
   - First run downloads the DistilBERT model (~268MB)
   - Subsequent restarts are much faster due to caching

5. **Your app is live!** 🎉
   - Access at: `https://huggingface.co/spaces/YOUR_USERNAME/mindful-journal`

### Alternative: Using Hugging Face CLI

\`\`\`bash
# Install Hugging Face CLI
pip install huggingface-hub

# Login
huggingface-cli login

# Create and push Space
cd /path/to/mindful-journal
git remote add hf https://huggingface.co/spaces/YOUR_USERNAME/mindful-journal
git push hf master
\`\`\`

---

## 🐳 Deploying with Docker (Any Platform)

### Build locally

\`\`\`bash
docker build -t mindful-journal .
\`\`\`

### Run locally

\`\`\`bash
docker run -p 3000:3000 \\
  -e DATABASE_URL="your_database_url" \\
  -e JWT_SECRET="your_secret_key" \\
  mindful-journal
\`\`\`

### Deploy to cloud platforms

**AWS ECS / Google Cloud Run / Azure Container Instances:**
1. Push image to container registry (ECR, GCR, ACR)
2. Create service with environment variables
3. Configure load balancer and SSL

**Railway / Render / Fly.io:**
1. Connect GitHub repository
2. Set Dockerfile as build method
3. Add environment variables in dashboard
4. Deploy!

---

## 🔧 Environment Variables

Required variables:

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | MySQL connection string | `mysql://user:pass@host:3306/db` |
| `JWT_SECRET` | Secret for JWT tokens | `your-random-secret-key` |
| `PORT` | Server port (optional) | `3000` |
| `NODE_ENV` | Environment | `production` |

Optional OAuth variables (if using custom auth):
- `OAUTH_SERVER_URL`
- `VITE_OAUTH_PORTAL_URL`
- `VITE_APP_ID`

---

## 📊 Database Setup

### Using TiDB Cloud (Recommended - Free Tier Available)

1. Sign up at https://tidbcloud.com
2. Create a new cluster (Serverless tier is free)
3. Get connection string from dashboard
4. Use as `DATABASE_URL`

### Using PlanetScale

1. Sign up at https://planetscale.com
2. Create database
3. Create branch (main)
4. Get connection string
5. Use as `DATABASE_URL`

### Using any MySQL database

The app works with any MySQL-compatible database (MySQL 8.0+, MariaDB, etc.)

---

## 🎯 Production Checklist

- [ ] Set strong `JWT_SECRET` (use `openssl rand -base64 32`)
- [ ] Configure database with SSL enabled
- [ ] Set up proper OAuth credentials
- [ ] Enable CORS for your domain
- [ ] Configure rate limiting
- [ ] Set up monitoring and logging
- [ ] Enable automated backups for database
- [ ] Test sentiment analysis performance under load
- [ ] Configure CDN for static assets (optional)
- [ ] Set up error tracking (Sentry, etc.)

---

## 🐛 Troubleshooting

**Build fails on Hugging Face:**
- Check Dockerfile syntax
- Ensure requirements.txt has correct package versions
- Check Space logs for specific errors

**Sentiment analysis is slow:**
- First request downloads model (~268MB), subsequent requests are cached
- Consider upgrading to CPU Upgrade on Hugging Face Spaces for better performance
- Implement request queuing for high traffic

**Database connection errors:**
- Verify DATABASE_URL format
- Check firewall rules allow connections from your deployment
- Ensure SSL is properly configured

**OAuth issues:**
- Verify all OAuth environment variables are set
- Check redirect URLs match your deployment domain
- Ensure OAuth app is configured for production use

---

## 📞 Support

If you encounter issues:
1. Check the [GitHub Issues](https://github.com/sachinjain2000/mindful-journal/issues)
2. Review Hugging Face Spaces documentation
3. Open a new issue with detailed error logs

---

**Happy Deploying! 🚀**
