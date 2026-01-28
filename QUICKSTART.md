# Quick Start Guide - EducationFree

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Your Browser
Navigate to: `http://localhost:5173`

---

## 📖 First Time Using the App?

### 1. Login
When you first open the app, you'll see the login page.

**Test credentials (use any valid data):**
- Name: `John Doe`
- Contact: `1234567890`
- Email: `john@example.com`

Click **Login** to continue.

### 2. Dashboard
After logging in, you'll see your dashboard with:
- Your user information
- Two category cards to explore

### 3. Explore Categories

#### Option A: Apps & Mods
1. Click on "Apps & Mods" card
2. View the available apps
3. Click "Verify & Download"
4. Follow the Instagram verification steps
5. Download the apps package

#### Option B: Class 8 Resources
1. Click on "Class 8 Resources" card
2. View the available resources
3. Click "Verify & Access"
4. Follow the Instagram verification steps
5. Access the study materials

### 4. Logout
Click the **Logout** button in the header when you're done.

---

## 🛠️ Developer Commands

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 📱 Testing on Mobile

### Using Local Network
1. Start the dev server: `npm run dev`
2. Look for the "Network" URL in the console
3. Open that URL on your mobile device (must be on same network)

### Using ngrok (External Access)
```bash
# Install ngrok
npm install -g ngrok

# Start dev server
npm run dev

# In another terminal, expose port 5173
ngrok http 5173
```

---

## 🎯 Key Features to Test

### ✅ Authentication
- [x] Login form validation
- [x] Session persistence (refresh page while logged in)
- [x] Protected routes (try accessing /dashboard without login)
- [x] Logout functionality

### ✅ Navigation
- [x] Dashboard → Category pages
- [x] Category pages → Back to dashboard
- [x] Direct URL access (try copy-pasting URLs)

### ✅ Verification System
- [x] First-time verification modal
- [x] Instagram link opens in new tab
- [x] Verification persists after page refresh
- [x] No modal on second visit to same category

### ✅ Responsive Design
- [x] Desktop view (> 768px)
- [x] Tablet view (481px - 768px)
- [x] Mobile view (≤ 480px)
- [x] Touch interactions on mobile

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill the process using the port
lsof -ti:5173 | xargs kill -9

# Or let Vite choose another port automatically
npm run dev
```

### Dependencies Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Clear dist and rebuild
rm -rf dist
npm run build
```

### localStorage Not Working
- Check if you're in private/incognito mode
- Some browsers block localStorage in this mode
- Try in a regular browser window

---

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```

This creates a `dist` folder with optimized files ready for deployment.

### Test Production Build Locally
```bash
npm run preview
```

Opens at `http://localhost:4173`

### Deploy to Hosting
Upload the contents of the `dist` folder to your hosting provider.

**Recommended Hosts:**
- Vercel (easiest)
- Netlify
- GitHub Pages
- Cloudflare Pages

See `DEPLOYMENT.md` for detailed deployment instructions.

---

## 💡 Tips

### Development Tips
1. Keep the dev server running while editing files
2. Changes auto-reload in the browser
3. Check the browser console for any errors
4. Use React DevTools for debugging

### Testing Tips
1. Test with different user data
2. Try all validation error cases
3. Test logout and login flow multiple times
4. Clear localStorage to test fresh user experience:
   ```javascript
   // In browser console:
   localStorage.clear()
   ```

### Performance Tips
1. Dev server is for development only (it's slower)
2. Use production build for performance testing
3. Check Network tab in DevTools for load times

---

## 📚 Next Steps

1. ✅ Test all features locally
2. ✅ Verify mobile responsiveness
3. ✅ Test on different browsers
4. ✅ Build for production
5. ✅ Deploy to hosting service

---

## 🎉 You're All Set!

Your EducationFree website is fully functional and ready to use!

For more details:
- Features documentation: `FEATURES.md`
- Deployment guide: `DEPLOYMENT.md`
- Project readme: `README.md`

Happy coding! 🚀
