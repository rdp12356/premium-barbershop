# 💈 Premium Barbers - High-End Grooming Website

Experience the masterclass of men's grooming. **Premium Barbers** is a stunning, production-ready single-page web application featuring a ultra-modern Glassmorphism UI, elegant animations, dark/light mode toggle, and rich features tailored to deliver an exceptional user experience.

Designed with meticulous detail, this website is optimized for performance, SEO, mobile responsiveness, and seamless deployment on platforms like Vercel.

---

## ✨ Features

- **💎 Premium Glassmorphism UI**: High-end visual aesthetics using frosted glass panels, subtle border reflections, and soft gradients.
- **🌓 Dark/Light Mode**: Smooth, instantaneous theme switching with persisted user preferences using `localStorage`.
- **📅 Visual Online Booking**: A sleek, user-friendly reservation form with dynamic service selections, date, and time options.
- **📱 Mobile-First & Responsive**: Designed to look absolutely breathtaking on all devices—from small phones to large desktop displays.
- **🎬 Fluid Micro-Animations**: Powered by **Framer Motion** for polished transition animations, fade-ins, and interactive hover effects.
- **💬 WhatsApp Floating Button**: A fixed, styled contact bubble allowing users to instantly start a chat with a pre-configured booking inquiry.
- **🗺️ Styled Google Maps Integration**: Includes an embedded map matching the brand's premium dark/light aesthetic.
- **⭐ Customer Reviews Showcase**: A clean testimonial grid showcasing high-quality customer reviews.
- **⚡ Fast Loading & High Performance**: Clean React architecture with lightning-fast builds powered by Vite.

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons (FontAwesome)](https://react-icons.github.io/react-icons/)
- **Build Tool**: Rolldown (Vite standard)

---

## 🚀 Getting Started

Follow these steps to set up and run the project locally.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18.0.0 or higher recommended).

### Installation

1. **Clone the repository**:
   ```bash
   git clone <your-repo-url>
   cd premium-barbershop
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) (or the displayed local port) in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📁 Project Structure

```text
premium-barbershop/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Booking.jsx     # Booking form reservation component
│   │   ├── Contact.jsx     # Contact info and Google Maps section
│   │   ├── FloatingWhatsApp.jsx # Floating WhatsApp bubble
│   │   ├── Gallery.jsx     # Haircut and styling image grid
│   │   ├── Hero.jsx        # Landing hero with animations
│   │   ├── Navbar.jsx      # Sticky navbar with theme toggle
│   │   ├── Services.jsx    # Price list & service selection
│   │   └── Testimonials.jsx# Customer reviews section
│   ├── lib/
│   │   └── utils.js        # Tailwind merge helper
│   ├── App.jsx             # Main layout assembly
│   ├── index.css           # Custom glassmorphism utilities & Tailwind imports
│   └── main.jsx            # Application entry point
├── index.html              # Main HTML entry with SEO metadata and Google Fonts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind theme configuration
└── package.json            # Scripts and project dependencies
```

---

## 🎨 Customizing Styles

You can easily adapt the branding colors to your specific design guidelines.
Open [tailwind.config.js](file:///d:/demo%20websites/premium-barbershop/tailwind.config.js) and modify the `gold` or `primary` colors to instantly update the site-wide appearance.

---

## 🌐 Deployment to Vercel

This project is fully structured for simple, single-click deployment to Vercel:

1. Connect your GitHub repository to Vercel.
2. Select **Vite** as the framework preset (it will automatically detect the build settings).
3. Click **Deploy**.

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
