# 🚀 Modern Developer Portfolio

A high-performance, visually stunning developer portfolio built with the latest web technologies. This project showcases advanced frontend capabilities including 3D rendering, smooth scrolling, and complex animations, all wrapped in a premium dark-themed design.

## ✨ Features

- **immersive 3D Experiences**: Integrated 3D elements using `react-three-fiber` and `drei`.
- **Smooth Scrolling**: Butter-smooth scroll experience powered by `Lenis`.
- **Advanced Animations**: Complex orchestration of layout and enter animations using `Framer Motion`.
- **Modern Styling**: Built with `Tailwind CSS v4` for a sleek, responsive, and maintainable design system.
- **Glassmorphism & Bento UI**: Trendy design patterns including glass effects and grid-based layouts.
- **Interactive Elements**: Custom cursor, hover effects, and micro-interactions to enhance user engagement.
- **Performance Optimized**: Lazy loading, optimized assets, and best practices for high Lighthouse scores.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 7](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Graphics**: [Three.js](https://github.com/mrdoob/three.js/) / [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- **Scrolling**: [Lenis](https://lenis.studiofreight.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📂 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Responsive navigation bar
│   ├── Hero.jsx         # 3D interactive hero section
│   ├── About.jsx        # Bento-grid style about section
│   ├── Projects.jsx     # Parallax project showcase
│   └── Skills.jsx       # Dynamic skill cloud/list
├── App.jsx              # Main application entry point with Lenis setup
└── main.jsx             # React DOM root
```

## 🚀 Getting Started

Follow these steps to set up the project locally on your machine.

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS version recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/portfolio.git
    cd portfolio
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

## 📜 Scripts

- `npm run dev`: Starts the development server with HMR.
- `npm run build`: Builds the production-ready bundle.
- `npm run preview`: Locally previews the production build.
- `npm run lint`: Runs ESLint to check for code quality issues.

## 🤝 Contributing

Contributions are welcome! If you have suggestions or improvements, please fork the repository and submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
