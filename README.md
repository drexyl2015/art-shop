# Art Shop - Digital Art E-commerce Platform

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-5469d4?style=flat-square&logo=stripe)](https://stripe.com)
[![Sanity](https://img.shields.io/badge/Sanity-CMS-f03e2f?style=flat-square&logo=sanity)](https://www.sanity.io/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

A modern, full-stack e-commerce platform for discovering and purchasing digital artwork. Built with Next.js, Sanity CMS, and Stripe payment processing.

[Live Demo](#live-demo) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Contributing](#contributing)

</div>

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
