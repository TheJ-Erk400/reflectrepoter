
# ReFlectReporter 🛡️

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue)](https://docs.docker.com/get-docker/)
[![PWA](https://img.shields.io/badge/PWA-Ready-brightgreen)](https://web.dev/progressive-web-apps/)

Advanced Security Reporting & Risk Analysis Platform powered by Groq AI.

## 🚀 Features

- AI-Powered Security Analysis
- Real-time Risk Assessment
- Automated Report Generation
- Groq AI Integration
- PWA Support
- Responsive Design

## 🛠️ Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Docker Deployment

```bash
# Build Docker image
docker build -t reflectreporter .

# Run container
docker run -p 80:80 reflectreporter
```

## 📱 GitHub Pages Deployment

The application is deployed and available for testing at [GitHub Pages](https://thej-erk400.github.io/reflectrepoter/).

### Manual Deployment Steps

1. Build the application with the correct base path:
   ```bash
   npm run build
   ```

2. Deploy to GitHub Pages manually:
   ```bash
   # Create a gh-pages branch
   git checkout -b gh-pages

   # Copy dist content
   cp -r dist/* .
   
   # Add, commit and push
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin gh-pages
   ```

3. Configure GitHub Pages in your repository settings:
   - Go to Settings > Pages
   - Select the gh-pages branch as the source
   - Save the changes

### Automated GitHub Actions Workflow

For automatic deployments, create a GitHub Actions workflow file:

1. Create a file at `.github/workflows/deploy.yml`
2. Add the following content:
   ```yaml
   name: Deploy to GitHub Pages
   
   on:
     push:
       branches:
         - main
   
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: 20
         - run: npm ci
         - run: npm run build
         - name: Deploy to GitHub Pages
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

## 📱 PWA Testing

Our Progressive Web App is available for testing and includes:

- ✅ Offline Support - Access key features without an internet connection
- ✅ Mobile Responsiveness - Optimized for all device sizes
- ✅ Push Notifications - Stay updated with security alerts
- ✅ App-like Experience - Install on home screen for quick access

### PWA Testing Checklist

1. **Installation Test**: Try installing the app on your device
2. **Offline Functionality**: Test the app with network disconnected
3. **Responsive Layout**: Verify UI on different screen sizes
4. **Performance**: Check load times and interactions

## 🔑 API Integration

ReFlectReporter uses Groq AI for enhanced security analysis. Configure your API key through our secure environment management system.

## 📦 Pricing Plans

- 🎯 Free Demo (1 Report)
- 💼 Work Plan
- 🎓 School Plan
- 🏢 Enterprise Plan

## 🔒 Security

- End-to-end encryption
- Secure API handling
- Regular security audits
- GDPR compliant

## 📄 License

MIT License - see LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 🌐 Links

- [Documentation](https://docs.reflectreporter.com)
- [GitHub Pages Demo](https://thej-erk400.github.io/reflectrepoter/)
- [Report Issues](https://github.com/TheJ-Erk400/reflectrepoter/issues)

---
© 2024 ReFlectReporter - Snow Citty Solutions™ & GuardingUS.AI. INC™
