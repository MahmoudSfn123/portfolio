# 🚀 Portfolio Website

A modern, responsive portfolio website built with Next.js,React,and Tailwind CSS. Features smooth animations, dynamic content, and a clean, professional design.

***

## ✨ Features

- 🎨 Modern UI with gradient effects and smooth animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast performance with Next.js
- 🎯 Interactive project showcase with filters
- 💼 Experience and education timeline
- 🛠️ Skills section with progress bars
- 📧 Contact form with validation
- 🌐 Social media integration

## 🛠️ Tech Stack

- **Framework:** Next.js 15
- **Language:** JavaScript/TypeScript
- **Styling:** Tailwind CSS
- **Icons:** React Icons
- **Animations:** Particle Background & Tailwind CSS Transitions
- **Deployment:** Vercel 

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/MahmoudSfn123/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create a .env.local file in the root directory (see .env.example)

4. Run the development server:
```bash 
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open http://localhost:3000 in your browser

## Project Structure
```
portfolio/
├── app/
|   ├── api/
|   |   ├──contact/
|   |   |   └── routes.js   # Nodemailer     
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
|   ├──favicon.ico
│   └── globals.css        # Global styles
├── components/
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Skills.tsx        # Skills section
│   ├── Experience.tsx    # Experience & Education
│   ├── Projects.tsx      # Projects showcase
│   ├── Contact.tsx       # Contact form
│   ├── Footer.tsx        # Footer
│   └── Navbar.tsx        # Navigation bar
├── constant/
│   └── constant.ts        # All data constants
├── public/
|   ├──cv/                 # cv.pdf
|   ├──workflows/          # workflows json files
│   └── images/            # Project images
├── .env.local             # Environment variables (not in git)
├── .gitignore             # Git ignore file
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind configuration
└── package.json           # Dependencies
```
## 🎨 Customization

### Update Personal Information 

Edit the constants in **constant/constant.ts**:
```ts
// Update navigation, skills, projects, experience, education, contact info
export const contactInfo = [...]
export const skillCategories = {...}
export const projectsData = [...]
export const experiences = [...]
export const education = [...]
export const contactInfo = [...]
export const socialLinks = [...]
export const quickLinks = [...]
```

### Update Images

Replace images in **public/images/** with your own project screenshots and profile pictures.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Visit vercel.com
3. Import your repository
4. Add environment variables
5. Deploy!

## License
This project is MIT licensed.

## 👤 Author

### Mahmoud Saifan 

- **Github :** https://github.com/MahmoudSfn123
- **Linkedin :** https://www.linkedin.com/in/mahmoud-saifan
- **Email :** Mahmoud.Saifan@hotmail.com

***

⭐️ If you like this project, please give it a star on GitHub! ⭐️

***

Made with ❤️ by Mahmoud Saifan

