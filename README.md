# Frontend Mentor - Space Tourism Website Solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Getting Started](#getting-started)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page
- View each page and be able to toggle between the tabs to see new information

### Screenshot

![Space Tourism Website](./src/app/preview.jpg)

### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - JavaScript library for building user interfaces
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **Next.js Image Optimization** - For optimized image loading
- **Google Fonts** - Bellefair, Barlow Condensed, and Barlow font families
- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first responsive design
- Client-side state management with React hooks

### What I learned

This project helped me strengthen my skills in:

- **Responsive Design**: Implementing a mobile-first approach with Tailwind CSS breakpoints to ensure the site looks great on all devices
- **Component Architecture**: Building reusable, interactive components with React hooks (useState for tab switching and mobile menu)
- **Next.js App Router**: Utilizing the latest Next.js features including the App Router, server and client components
- **Typography System**: Implementing custom Google Fonts (Bellefair, Barlow Condensed, Barlow) with Next.js font optimization
- **Interactive UI Elements**: Creating smooth transitions, hover effects, and animated elements (rotating planets, expanding buttons)
- **Responsive Images**: Using Next.js Image component with different image sources for mobile/tablet/desktop viewports
- **Accessibility**: Implementing proper ARIA labels, semantic HTML, and keyboard navigation

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm package manager

### Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/space-tourism-website.git
```

2. Navigate to the project directory

```bash
cd space-tourism-website
```

3. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

4. Run the development server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
space-tourism-website/
├── public/
│   └── assets/          # Images and icons
├── src/
│   └── app/
│       ├── components/  # Reusable components (Header, NavLinks)
│       ├── crew/        # Crew page
│       ├── destination/ # Destination page
│       ├── technology/  # Technology page
│       ├── globals.css  # Global styles and custom animations
│       ├── layout.jsx   # Root layout with fonts
│       └── page.jsx     # Home page
└── README.md
```

## Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Interactive navigation with active states
- ✅ Mobile hamburger menu with slide-out sidebar
- ✅ Tab-based content switching on Destination page
- ✅ Dot navigation on Crew page
- ✅ Numbered navigation on Technology page
- ✅ Smooth animations and transitions
- ✅ Rotating planet animations
- ✅ Responsive background images
- ✅ Optimized font loading
- ✅ Semantic HTML and accessibility features

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- GitHub - [@yourusername](https://github.com/yourusername)

## Acknowledgments

- Design provided by [Frontend Mentor](https://www.frontendmentor.io)
- Built with guidance from Next.js and Tailwind CSS documentation
