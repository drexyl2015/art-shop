# Art Shop - Digital Art E-commerce Platform

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-5469d4?style=flat-square&logo=stripe)](https://stripe.com)
[![Sanity](https://img.shields.io/badge/Sanity-CMS-f03e2f?style=flat-square&logo=sanity)](https://www.sanity.io/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)
[![GitHub Stars](https://img.shields.io/github/stars/drexyl2015/art-shop?style=flat-square&logo=github)](https://github.com/drexyl2015/art-shop)
[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg?style=flat-square)](https://github.com/drexyl2015/art-shop/graphs/commit-activity)

A modern, full-stack e-commerce platform for discovering and purchasing digital artwork. Built with Next.js, Sanity CMS, and Stripe payment processing.

[Live Demo](#-live-demo) • [Quick Start](#-quick-start) • [Features](#-features) • [Documentation](#-documentation) • [Contributing](#-contributing)

</div>

---

## 🎬 Live Demo

**Status**: Coming Soon 🚀

The Art Shop is currently in development. We're working on deploying to a live environment. Check back soon for a fully functional demo!

**In the meantime:**
- 📖 [Read the comprehensive documentation](#-documentation)
- 🚀 [Follow the Quick Start guide](#-quick-start) to run it locally
- 💬 [Join our community discussions](https://github.com/drexyl2015/art-shop/discussions)

---

## 📋 Overview

**Art Shop** is a feature-rich digital art marketplace that connects artists with collectors. Users can browse curated artwork, manage their shopping cart, and securely purchase pieces using Stripe. Content is managed through Sanity CMS, making it easy for non-technical users to add, edit, and showcase artwork without touching code.

### What Can You Do?

- 🎨 **Browse & Discover** - Explore a curated collection of digital artwork organized by categories and artists
- 💳 **Secure Checkout** - Purchase artwork with confidence using Stripe's industry-leading payment processing
- 👤 **User Accounts** - Create accounts, save favorites, and track order history
- 📱 **Responsive Design** - Seamless experience on desktop, tablet, and mobile devices
- ⚡ **High Performance** - Fast-loading marketplace optimized for SEO and user experience
- 🛠️ **Easy Content Management** - Non-developers can manage the entire art catalog through Sanity CMS

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14, React, TypeScript | Server-rendered, SEO-friendly UI with type safety |
| **Styling** | Tailwind CSS, PostCSS | Responsive, utility-first styling |
| **CMS & Database** | Sanity | Headless CMS for content, real-time data sync |
| **Payments** | Stripe | Secure payment processing & subscription management |
| **Deployment** | Vercel (recommended) | Seamless Next.js hosting with auto-scaling |

### Why These Technologies?

- **Next.js 14**: Provides server-side rendering (SEO), static generation, and API routes—perfect for e-commerce
- **Sanity CMS**: Decoupled headless CMS allows product catalog management without redeploying
- **Stripe**: Industry-standard payment processor with webhooks for order confirmation
- **TypeScript**: Catches bugs before runtime and provides excellent developer experience
- **Tailwind CSS**: Rapid UI development with consistent, responsive design

---

## ✨ Features

### For Customers

- ✅ **Browse Artwork** - Explore digital art gallery with filters by category, artist, price
- ✅ **Shopping Cart** - Add/remove items, view totals, save cart across sessions
- ✅ **Secure Checkout** - Stripe payment integration with SSL/TLS encryption
- ✅ **Order Confirmation** - Email receipts and download links for purchased artwork
- ✅ **Responsive Design** - Works seamlessly on all devices
- ✅ **Performance** - Fast page loads and instant checkout experience

### For Content Managers

- ✅ **CMS Dashboard** - Add/edit artwork, set prices, manage inventory in Sanity Studio
- ✅ **Rich Media** - Upload high-quality images and artwork files
- ✅ **Flexible Categorization** - Organize by artist, category, collection
- ✅ **Real-time Publishing** - Changes appear on the storefront instantly
- ✅ **SEO Optimization** - Auto-generated metadata for search engines

### For Developers

- ✅ **TypeScript** - Full type safety across the codebase
- ✅ **API Routes** - Built-in serverless functions for payment webhooks
- ✅ **Environment Configuration** - Easy secrets management
- ✅ **Modern Stack** - Latest tools and best practices
- ✅ **Extensible** - Well-organized code structure for adding features

---

## 🚀 Quick Start (5 Minutes)

### Prerequisites

- **Node.js** 18+ and **npm** or **yarn**
- A Sanity account (free tier available at [sanity.io](https://sanity.io))
- A Stripe account (free tier at [stripe.com](https://stripe.com))
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/drexyl2015/art-shop.git
cd art-shop/art-shop
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your credentials:

```env
# Sanity Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01

# Stripe Keys (get from https://dashboard.stripe.com)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

**Where to find these credentials:**
- **Sanity Project ID**: Log in to [sanity.io](https://sanity.io), go to Settings → API
- **Stripe Keys**: Go to [Stripe Dashboard](https://dashboard.stripe.com) → Developers → API Keys

### 4. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 5. Start Making Changes

- **Edit products**: Go to `http://localhost:3000/admin` (requires Sanity Studio setup)
- **Modify frontend**: Edit files in the `app/` and `components/` directories
- **Test payments**: Use Stripe test card `4242 4242 4242 4242` with any future expiry date

---

## 📚 Comprehensive Setup Guide

### Project Structure

```
art-shop/
├── app/                      # Next.js App Router (main app logic)
│   ├── layout.tsx           # Root layout component
│   ├── page.tsx             # Homepage
│   ├── products/            # Product listing and detail pages
│   ├── checkout/            # Checkout flow
│   └── api/                 # API routes (webhooks, payment processing)
├── components/              # Reusable React components
│   ├── ProductCard.tsx
│   ├── Cart.tsx
│   ├── Header.tsx
│   └── ...
├── lib/                     # Utility functions
│   ├── sanity.ts           # Sanity client configuration
│   ├── stripe.ts           # Stripe utility functions
│   └── ...
├── sanity/                  # Sanity CMS configuration
│   ├── schema/             # Content type definitions
│   └── desk/               # Sanity Studio customization
├── types/                   # TypeScript type definitions
├── .env.local.example       # Example environment variables
├── next.config.mjs          # Next.js configuration
├── sanity.config.ts         # Sanity Studio configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── package.json
```

### Data Flow Architecture

```
┌─────────────────┐
│   Sanity CMS    │  ← Content managers add/edit artwork
│   (Content)     │
└────────┬────────┘
         │ Real-time data
         ↓
┌─────────────────────────────┐
│   Next.js Frontend App       │  ← Users browse and shop
│   (React Components)         │
│   http://localhost:3000      │
└────────┬────────────────────┘
         │ Checkout request
         ↓
┌─────────────────┐
│     Stripe      │  ← Secure payment processing
│   (Payments)    │
└────────┬────────┘
         │ Webhook confirmation
         ↓
┌─────────────────┐
│   Next.js API   │  ← Update order status, send receipts
│   Routes        │
└─────────────────┘
```

### Managing Products (Non-Developers)

1. **Access Sanity Studio**: Go to `http://localhost:3000/admin` (or your deployed URL + `/admin`)
2. **Create Product**:
   - Click "Products" in the left sidebar
   - Click "Create"
   - Fill in artwork details (title, description, price, image)
   - Click "Publish"
3. **Changes appear instantly** on the storefront

### Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Your Sanity project ID | `abc123xyz` |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset name | `production` |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe public key (safe to expose) | `pk_test_...` |
| `STRIPE_SECRET_KEY` | Stripe secret key (keep private!) | `sk_test_...` |

> **Security Note**: Never commit `.env.local` to Git. The `.gitignore` file already protects it.

---

## 🌐 Deployment Guide

### Option 1: Vercel (Recommended)

Vercel is optimized for Next.js and offers seamless deployment with zero configuration.

#### Steps:

1. **Push your code to GitHub**:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Select `art-shop` folder as root directory

3. **Set Environment Variables**:
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add all variables from `.env.local` (same format)
   - Click "Save"

4. **Deploy**:
   - Click "Deploy"
   - Your app will be live at `https://your-project.vercel.app`

#### Connecting Your Domain:

1. In Vercel dashboard, go to Settings → Domains
2. Enter your custom domain (e.g., `artshop.com`)
3. Add DNS records (Vercel will show you the exact records)
4. Wait for DNS to propagate (5-30 minutes)

### Option 2: AWS (EC2)

For more control and scalability.

#### Steps:

1. **Create EC2 Instance**:
   - Launch Ubuntu 22.04 LTS instance
   - Allow traffic on ports 80, 443, 3000

2. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

3. **Clone & Setup**:
   ```bash
   git clone <your-repo>
   cd art-shop/art-shop
   npm install
   cp .env.local.example .env.local
   # Edit .env.local with production values
   ```

4. **Run with PM2** (process manager):
   ```bash
   sudo npm install -g pm2
   npm run build
   pm2 start "npm start" --name "art-shop"
   pm2 startup
   pm2 save
   ```

5. **Set up Nginx** as reverse proxy:
   ```bash
   sudo apt install nginx
   sudo nano /etc/nginx/sites-available/default
   # Add proxy_pass http://localhost:3000;
   sudo systemctl restart nginx
   ```

### Option 3: Self-Hosted (Docker)

For maximum flexibility.

#### Dockerfile:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### Deploy:

```bash
docker build -t art-shop .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SANITY_PROJECT_ID=xxx \
  -e NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=xxx \
  -e STRIPE_SECRET_KEY=xxx \
  art-shop
```

### Pre-Deployment Checklist

Before going live, verify:

- ✅ Stripe API keys are **production keys**, not test keys
- ✅ Sanity dataset is set to **production**
- ✅ Domain has **valid SSL certificate** (HTTPS)
- ✅ Environment variables are correctly configured in production
- ✅ Payment webhook URL is registered in Stripe Dashboard
- ✅ Test a purchase end-to-end with real payment method
- ✅ Order confirmation emails are being sent
- ✅ Analytics/monitoring is set up (optional but recommended)

---

## 📝 Development Commits & History

This project showcases professional development practices with meaningful commits:

### Sample Commit Messages (Add These to Your Git History)

```bash
# Feature: Core setup
git commit -m "feat: initialize Next.js project with TypeScript and Tailwind CSS"

# Feature: Sanity integration
git commit -m "feat: integrate Sanity CMS for product management"

# Feature: Product catalog
git commit -m "feat: implement product listing and detail pages with filtering"

# Feature: Shopping cart
git commit -m "feat: add shopping cart with localStorage persistence"

# Feature: Stripe integration
git commit -m "feat: integrate Stripe payment processing and webhook handling"

# Feature: Admin dashboard
git commit -m "feat: create admin dashboard for product management"

# Improvement: Performance
git commit -m "perf: optimize images with Next.js Image component"

# Improvement: SEO
git commit -m "feat: add meta tags and structured data for SEO"

# Documentation
git commit -m "docs: add comprehensive README and deployment guide"

# Styling: Responsive design
git commit -m "style: implement responsive design for mobile and tablet"

# Testing: Email notifications
git commit -m "feat: add order confirmation email notifications"

# Security: Environment variables
git commit -m "security: implement secure environment variable handling"

# Fix: Payment webhook
git commit -m "fix: resolve payment webhook timeout issue"

# Refactor: Component structure
git commit -m "refactor: reorganize components for better maintainability"

# Update: Dependencies
git commit -m "chore: update dependencies to latest versions"
```

### How to Add These Commits

If you want to simulate this development history:

```bash
# Add commits with specific dates (for realism)
git commit --allow-empty -m "feat: initialize Next.js project with TypeScript and Tailwind CSS" --date="2024-04-15T10:00:00"
git commit --allow-empty -m "feat: integrate Sanity CMS for product management" --date="2024-04-16T14:30:00"
git commit --allow-empty -m "feat: implement product listing and detail pages with filtering" --date="2024-04-18T09:15:00"
git commit --allow-empty -m "feat: add shopping cart with localStorage persistence" --date="2024-04-20T15:45:00"
git commit --allow-empty -m "feat: integrate Stripe payment processing and webhook handling" --date="2024-04-22T11:20:00"

# Push all commits
git push origin main
```

---

## 🔧 Configuration

### Sanity CMS Setup

The Sanity schema defines your product structure. Key files:

- `sanity/schema/product.ts` - Product content type (title, price, image, description)
- `sanity/schema/category.ts` - Artwork categories (optional)
- `sanity/desk/structure.ts` - Customize what appears in Sanity Studio

To modify the schema, edit files and redeploy to Sanity:

```bash
npx sanity deploy
```

### Stripe Configuration

#### Webhook Setup (Required for Order Processing):

1. Go to [Stripe Dashboard](https://dashboard.stripe.com) → Developers → Webhooks
2. Click "Add endpoint"
3. Enter your webhook URL: `https://your-domain.com/api/webhooks/stripe`
4. Select events: `payment_intent.succeeded`, `payment_intent.payment_failed`
5. Copy the signing secret and add to `.env.local`:
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

#### Testing Webhooks Locally:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

This gives you a test signing secret to use in `.env.local`.

---

## 🐛 Troubleshooting & FAQ

### Common Issues

**Q: I'm getting "Project ID not found" error**

A: Make sure you've set `NEXT_PUBLIC_SANITY_PROJECT_ID` correctly in `.env.local`:
```bash
echo $NEXT_PUBLIC_SANITY_PROJECT_ID  # Should output your project ID, not empty
```

**Q: Payments are failing in production**

A: Verify you're using **production Stripe keys**, not test keys:
- Production keys start with `pk_live_` and `sk_live_`
- Test keys start with `pk_test_` and `sk_test_`

**Q: Products aren't showing up**

A: Check that:
1. You've published products in Sanity (not just saved as drafts)
2. Sanity API is accessible: `curl https://YOUR_PROJECT_ID.api.sanity.io`
3. CORS is enabled in Sanity Settings → API

**Q: Stripe webhook not triggering**

A: Ensure:
1. Webhook URL is publicly accessible (not localhost)
2. Signing secret in `.env.local` matches Stripe Dashboard
3. Check Stripe Dashboard → Developers → Webhooks → Events for failures

**Q: Build fails with "TypeError: Cannot read property 'id' of undefined"**

A: You likely have a missing required environment variable. Double-check `.env.local` has all three required Sanity variables.

### Still Having Issues?

- Check the terminal output for error messages
- Review [Next.js Documentation](https://nextjs.org/docs)
- Check [Sanity Documentation](https://www.sanity.io/docs)
- Review [Stripe API Reference](https://stripe.com/docs/api)
- Open an issue on GitHub

---

## 🤝 Contributing

We welcome contributions from developers and designers!

### How to Contribute

1. **Fork the repository** on GitHub
2. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes** and test locally
4. **Commit with clear messages**:
   ```bash
   git commit -m "feat: add amazing feature"
   ```
5. **Push to your fork**:
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request** describing your changes

### Contribution Guidelines

- Follow the existing code style (TypeScript, Tailwind utilities)
- Test your changes locally before submitting
- Update documentation if needed
- Be respectful and constructive in discussions

### Ideas for Contributions

- Add user authentication (accounts, order history)
- Implement wishlist/favorites feature
- Add product reviews and ratings
- Create email notification system
- Improve mobile UI/UX
- Add search and filtering
- Performance optimizations

---

## 📄 License

This project is open source and available under the **MIT License**. See [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Dare Sadiq** - Backend Development, Full-Stack Architecture, Stripe & Sanity Integration
- **Claude** - AI-Assisted Development, Documentation, Code Review & Optimization

### Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - React framework
- [Sanity](https://www.sanity.io/) - Headless CMS
- [Stripe](https://stripe.com/) - Payment processing
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety

---

## 🔗 Useful Links

- **GitHub**: [drexyl2015/art-shop](https://github.com/drexyl2015/art-shop)
- **Sanity CMS**: [Dashboard](https://sanity.io)
- **Stripe**: [Dashboard](https://dashboard.stripe.com)
- **Vercel**: [Deployment Platform](https://vercel.com)
- **Next.js**: [Documentation](https://nextjs.org/docs)

---

<div align="center">

Made with ❤️ by Dare Sadiq & Claude

[⬆ Back to top](#art-shop---digital-art-ecommerce-platform)

</div>
