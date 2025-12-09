# Amorah Realty - Real Estate Website

A modern real estate website built with Next.js, TypeScript, and Tailwind CSS for Amorah Realty, featuring properties across Nigeria.

## Features

- 🏠 **Hero Section** - Beautiful landing page with call-to-action
- 🏘️ **Property Listings** - Browse houses and lands across Nigeria
- 🔍 **Advanced Filters** - Filter by location and property type (House/Land)
- 📱 **Responsive Design** - Works perfectly on all devices
- 🎨 **Custom Color Scheme** - Red, Black, and Gold branding

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Next/Image** - Optimized images

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Pages

- **Home** (`/`) - Hero section and featured properties
- **Buy** (`/buy`) - Browse all properties with filters
- **Sell** (`/sell`) - List your property
- **Contact** (`/contact`) - Get in touch

## Color Scheme

- **Red**: `#DC2626` - Primary actions and accents
- **Black**: `#000000` - Headers and navigation
- **Gold**: `#D4AF37` - Highlights and branding

## Project Structure

```
├── app/
│   ├── buy/          # Buy properties page with filters
│   ├── sell/         # Sell property page
│   ├── contact/      # Contact page
│   ├── layout.tsx    # Root layout
│   └── page.tsx      # Home page
├── components/
│   ├── Navbar.tsx           # Navigation bar
│   ├── Hero.tsx             # Hero section
│   ├── FeaturedProperties.tsx # Featured listings
│   └── Footer.tsx           # Footer
└── ...
```

## Build for Production

```bash
npm run build
npm start
```

