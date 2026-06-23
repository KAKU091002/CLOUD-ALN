# CLOUD-ALN

A modern cloud-based application built with React, TypeScript, and Supabase for seamless data management and real-time collaboration.

**Live Demo**: [https://cloud-aln.vercel.app](https://cloud-aln.vercel.app)

---

## 🚀 Features

- **Real-time Data Management** - Powered by Supabase for instant synchronization
- **Modern UI** - Built with shadcn-ui components and Tailwind CSS
- **TypeScript** - Fully typed for better development experience
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Fast Development** - Vite for lightning-quick hot module replacement
- **Production Ready** - Deployed on Vercel with optimized performance

---

## 📋 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Vite** | Lightning-fast build tool and dev server |
| **React** | UI framework for building interactive interfaces |
| **TypeScript** | Type-safe JavaScript for better code quality |
| **Supabase** | Backend as a Service (PostgreSQL + real-time) |
| **Tailwind CSS** | Utility-first CSS framework |
| **shadcn-ui** | High-quality React components |
| **ESLint** | Code quality and consistency |

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 16.x or higher
- npm or bun package manager

### Quick Start

```bash
# Clone the repository
git clone https://github.com/KAKU091002/CLOUD-ALN.git
cd CLOUD-ALN

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun run dev
```

The application will be available at `http://localhost:5173`

---

## 📦 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint to check code quality
npm run lint

# Run ESLint with auto-fix
npm run lint -- --fix
```

---

## 📁 Project Structure

```
CLOUD-ALN/
├── src/
│   ├── components/          # React components
│   ├── pages/              # Page components
│   ├── App.tsx            # Main app component
│   └── main.tsx           # Entry point
├── public/                 # Static assets
├── supabase/              # Supabase configuration
├── components.json        # shadcn-ui component config
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── eslint.config.js       # ESLint configuration
└── package.json           # Project dependencies
```

---

## 🔧 Configuration

### Supabase Setup

To connect your own Supabase instance:

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy your project URL and API keys
3. Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Update the Supabase configuration in your application

### Environment Variables

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key
```

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

The project is pre-configured for Vercel deployment:

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Set environment variables in Vercel dashboard
4. Deploy with a single click

```bash
# Or deploy via CLI
npm install -g vercel
vercel
```

### Deploy Elsewhere

The project can be deployed to any Node.js hosting:

```bash
npm run build
# The `dist/` folder is ready for production
```

---

## 📝 Development Workflow

### Using Lovable

This project was created with [Lovable](https://lovable.dev) and can be edited directly there:

1. Visit your Lovable project
2. Make changes through the visual editor or by prompting
3. Changes are automatically committed to GitHub

### Using Your IDE

Edit files locally and push to GitHub:

```bash
# Make your changes
git add .
git commit -m "Your commit message"
git push origin main
```

### Using GitHub Codespaces

1. Go to the repository main page
2. Click "Code" → "Codespaces" → "New codespace"
3. Edit files directly in the browser
4. Commit and push when done

---

## 🧪 Code Quality

This project includes ESLint for code consistency:

```bash
# Check for linting errors
npm run lint

# Fix linting errors automatically
npm run lint -- --fix
```

---

## 📚 Component Library

This project uses **shadcn-ui**, a collection of beautifully designed, accessible React components. Browse available components:

- Visit [shadcn-ui docs](https://ui.shadcn.com)
- Components are automatically configured for this project

---

## 🔒 Security

- API keys are stored as environment variables
- Never commit `.env.local` to version control
- Use `.gitignore` to exclude sensitive files

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3000
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Supabase Connection Issues
- Verify environment variables are set correctly
- Check Supabase project is active
- Ensure API keys have proper permissions

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**KAKU091002**
- GitHub: [@KAKU091002](https://github.com/KAKU091002)


---

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescripthandbook.org)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [shadcn-ui Components](https://ui.shadcn.com)

