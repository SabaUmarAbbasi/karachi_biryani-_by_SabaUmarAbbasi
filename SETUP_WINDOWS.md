# Windows Setup Instructions

This guide will help you set up and run the Special Unique Karachi Biriyani website on Windows.

## Prerequisites

1. **Install Node.js**
   - Download from [nodejs.org](https://nodejs.org/)
   - Install version 18 or higher
   - Verify installation:
     ```powershell
     node --version
     npm --version
     ```

## Installation Steps

### Step 1: Navigate to Project Directory
```powershell
cd C:\Users\user\karachi-biriyani
```

### Step 2: Install Dependencies
```powershell
npm install
```

This will install all required packages including:
- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Shadcn UI components
- Lucide React icons

### Step 3: Run Development Server
```powershell
npm run dev
```

### Step 4: Open in Browser
Open your web browser and go to:
```
http://localhost:3000
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Issue: Script Execution Policy Error
If you get an error about scripts being disabled:

1. Open PowerShell as Administrator
2. Run:
   ```powershell
   Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
   ```
3. Type `Y` and press Enter

### Issue: Port Already in Use
If port 3000 is already in use:
```powershell
npm run dev -- -p 3001
```

### Issue: Node Modules Not Found
Delete `node_modules` and reinstall:
```powershell
Remove-Item -Recurse -Force node_modules
npm install
```

## Project Features

✅ Home page with animated hero section
✅ Menu page with category filtering
✅ About page with restaurant story
✅ Contact page with form
✅ Order modal with animations
✅ Responsive navbar and footer
✅ Fully responsive design

## Next Steps

1. **Customize Content**
   - Edit menu items in `app/menu/page.tsx`
   - Update about story in `app/about/page.tsx`
   - Change contact info in `app/contact/page.tsx`

2. **Deploy**
   - Deploy to Vercel: [vercel.com](https://vercel.com)
   - Deploy to Netlify: [netlify.com](https://netlify.com)

3. **Add Images**
   - Place images in `public/` folder
   - Update image references in components

## Support

For issues or questions about the website, please check:
- README.md for general documentation
- Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Tailwind CSS docs: [tailwindcss.com/docs](https://tailwindcss.com/docs)

---

**Enjoy building your restaurant website!** 🍛✨
