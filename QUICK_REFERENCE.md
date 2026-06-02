# 🎯 Quick Reference Card

## 🚀 Common Commands

```bash
# Setup
npm install              # Install dependencies
npm run dev             # Start development server
npm run build           # Build for production
npm start              # Run production server
npm run lint           # Run ESLint

# Useful for development
npm run dev -- -p 3001 # Use different port
npm run build --analyze # Analyze bundle size
```

## 📁 Key Files to Customize

| Section | File | What to Change |
|---------|------|---|
| **Hero** | `src/components/sections/Hero.tsx` | Headline, description, roles |
| **About** | `src/components/sections/About.tsx` | Bio, skills, expertise |
| **Timeline** | `src/components/sections/Journey.tsx` | Milestones, years, achievements |
| **Projects** | `src/components/sections/Projects.tsx` | Project title, tech stack |
| **Reviews** | `src/components/sections/Reviews.tsx` | Client testimonials |
| **Contact** | `src/components/sections/Contact.tsx` | Email, phone, social links |
| **Navbar** | `src/components/Navbar.tsx` | Logo text, menu items |
| **Footer** | `src/components/Footer.tsx` | Copyright year, links |
| **Colors** | `tailwind.config.js` | Brand colors (accent, dark) |
| **SEO** | `src/app/layout.tsx` | Title, description, keywords |

## 🎨 Common Customizations

### Change Accent Color
In `tailwind.config.js`, line 10:
```javascript
'accent': '#00d4ff',  // Change to your color
```

### Update Hero Headline
In `src/components/sections/Hero.tsx`, around line 35:
```tsx
<span className="text-accent">Your</span> <span>Headline</span>
```

### Add New Project
In `src/components/sections/Projects.tsx`, add to projects array:
```tsx
{
  title: 'Project Name',
  description: 'What it does',
  tags: ['Tag1', 'Tag2'],
  color: 'from-blue-500 to-cyan-400',
  icon: '🚀',
}
```

### Update Contact Info
In `src/components/sections/Contact.tsx`:
```tsx
email: 'your-email@example.com',
phone: '+62 XXX XXXX XXXX',
location: 'City, Country',
```

### Add Social Link
In `src/components/Footer.tsx`:
```tsx
{ icon: Github, href: 'https://github.com/username', label: 'GitHub' }
```

## 🔗 Important Links

- **Localhost**: http://localhost:3000
- **GitHub**: [github.com](https://github.com)
- **Vercel**: [vercel.com](https://vercel.com)
- **Netlify**: [netlify.com](https://netlify.com)
- **Tailwind**: [tailwindcss.com](https://tailwindcss.com)
- **Framer Motion**: [framer.com/motion](https://www.framer.com/motion/)

## 📋 Deployment Checklist

- [ ] All text customized
- [ ] Projects added
- [ ] Contact info updated
- [ ] Colors match brand
- [ ] Social links working
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Push to GitHub
- [ ] Connect to Vercel/Netlify
- [ ] Set custom domain
- [ ] Enable SSL/HTTPS

## 🎯 File Organization

```
src/
├── app/              # Pages and global
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── sections/     # All page sections
└── utils/            # Helper functions
```

## 💡 Pro Tips

| Tip | Details |
|-----|---------|
| Hot Reload | Changes auto-apply while dev server running |
| Mobile Test | Press F12 → Toggle device toolbar |
| Colors | Edit one file = instant everywhere |
| Animations | Adjust duration in Framer Motion props |
| Responsive | Use `sm:`, `md:`, `lg:` prefixes |

## 🐛 Quick Fixes

```bash
# Styles not showing?
rm -rf .next && npm run dev

# Port in use?
npm run dev -- -p 3001

# Need clean install?
rm -rf node_modules && npm install

# Build failing?
npm run build (check error message)
```

## 📊 Performance Targets

- ✅ Build time: < 30 seconds
- ✅ Load time: < 2 seconds
- ✅ Lighthouse: > 90
- ✅ Mobile score: > 85

## 🚀 Deployment Time

| Service | Setup | Effort |
|---------|-------|--------|
| Vercel | 2 min | 🟢 Easiest |
| Netlify | 5 min | 🟢 Easy |
| Railway | 5 min | 🟢 Easy |
| DigitalOcean | 20 min | 🟡 Medium |

**Recommendation**: Use Vercel!

## 📱 Responsive Sizes

```
Mobile:  < 768px   → sm
Tablet:  768-1024px → md
Desktop: > 1024px  → lg
```

## 🎓 Learning Path

1. Read README.md (overview)
2. Read QUICKSTART.md (setup)
3. Customize Hero section
4. Customize About section
5. Add projects
6. Test mobile
7. Deploy to Vercel
8. Add custom domain

## ✨ CSS Classes You'll Use Most

```html
<!-- Spacing -->
p-6        <!-- Padding 6 -->
py-20      <!-- Padding Y-axis -->
px-12      <!-- Padding X-axis -->

<!-- Text -->
text-white           <!-- White text -->
text-gray-400        <!-- Gray text -->
text-accent          <!-- Accent color -->
font-bold            <!-- Bold -->
text-2xl             <!-- Large text -->

<!-- Layout -->
flex               <!-- Flexbox -->
grid               <!-- Grid -->
gap-8              <!-- Gap between items -->

<!-- Effects -->
rounded-lg         <!-- Rounded corners -->
border             <!-- Border -->
bg-gradient-to-r   <!-- Gradient -->
hover:scale-105    <!-- Hover effect -->
transition-all     <!-- Smooth transitions -->
```

## 🔑 Most Important Files

1. **Hero section** - First impression
2. **About section** - Your story
3. **Projects section** - Your work
4. **Contact section** - How to reach you
5. **tailwind.config.js** - Brand colors

## 🎯 Next Steps (In Order)

```
1. npm install           ← Install packages
2. npm run dev          ← Start local server
3. Edit Hero section    ← Main customization
4. Edit About section   ← Your story
5. Add projects         ← Your work
6. Edit contact info    ← Email, phone
7. npm run build        ← Production build
8. Deploy to Vercel     ← Go live!
```

## 📞 When Stuck

1. Check error message in terminal
2. Read README.md or QUICKSTART.md
3. Review component comments
4. Check Tailwind/Next.js docs
5. Clear `.next` folder and rebuild

---

**Keep this card handy!** 📌

Quick saves time. Detailed guides in README.md, QUICKSTART.md, and DEPLOYMENT.md.
