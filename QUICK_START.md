# 🚀 Quick Start Guide - EcoLoop Platform

## ✅ Current Status

**Both servers are RUNNING and READY!**

- ✅ **Backend Server**: http://localhost:5000/api
- ✅ **Frontend App**: http://localhost:5173

---

## 📱 Access the Application

### Open your browser and navigate to:
```
http://localhost:5173
```

---

## 🎭 Demo Mode Active

The platform is running in **demo/fallback mode** which means:
- ✅ Authentication works without Firebase
- ✅ Frontend displays demo data
- ✅ All features are accessible
- ✅ Perfect for testing and presentations

---

## 🔄 Switch Between Portals

Use the **Portal Switcher** in the top navbar:

### 👤 USER Portal
- Add e-waste items
- View nearby vendors
- Track pickups
- Earn points and certificates
- Join community

### 🏪 VENDOR Portal  
- View nearby e-waste on map
- Make offers
- Manage pickups
- Update processing status
- View analytics

### 👨‍💼 ADMIN Portal
- Manage users and vendors
- View platform analytics
- Upload courses
- Issue certificates
- Moderate community

---

## 🧪 Test the Complete Workflow

### Step-by-Step Demo:

1. **Start at Landing Page** (http://localhost:5173)
   - Explore features and how it works

2. **Switch to USER Portal** (use portal switcher)
   - Click "Add E-Waste"
   - Fill in product details: Laptop, Working, 3 years old
   - Upload image or use placeholder
   - See AI classification and value estimate
   - Choose "SELL"
   - View nearby vendors on map
   - Request pickup from a vendor

3. **Switch to VENDOR Portal**
   - View nearby e-waste on map
   - See pickup requests
   - Accept request
   - Update status: Picked Up → Inspecting → Reused
   - View vendor analytics

4. **Switch to ADMIN Portal**
   - View platform-wide statistics
   - See all users and vendors
   - View e-waste items and processing status
   - Access analytics charts

5. **Back to USER Portal**
   - Check notifications for updates
   - View E-Waste Passport (complete journey)
   - See points earned
   - Check leaderboard ranking
   - View environmental impact dashboard

6. **Explore Additional Features**
   - **Awareness Academy**: Browse courses
   - **Calculator Page**: Test value and impact calculators
   - **Community**: View posts and discussions
   - **Leaderboard**: See top contributors

---

## 🎯 Key Pages to Test

### Public Pages (No auth required)
- `/` - Landing Page
- `/awareness` - E-Waste Awareness Info
- `/calculator` - Value & Impact Calculators
- `/courses` - Course Catalog
- `/community` - Community Forum
- `/leaderboard` - Leaderboard Rankings

### User Pages
- `/dashboard` - User Dashboard with Stats
- `/add-ewaste` - Submit E-Waste Form
- `/my-ewaste` - My E-Waste Items List
- `/nearby-vendors` - Vendor Map & List
- `/certificates` - My Certificates
- `/impact` - Personal Impact Dashboard

### Vendor Pages
- `/vendor` - Vendor Dashboard
- `/vendor/nearby-ewaste` - E-Waste Map
- `/vendor/processing` - Processing Management

### Admin Pages
- `/admin` - Admin Dashboard
- `/admin/vendors` - Vendor Management

---

## 🔧 Troubleshooting

### If Frontend Doesn't Load:
```bash
cd client
npm run dev
```

### If Backend API Not Responding:
```bash
cd server
npm run dev
```

### Check Server Status:
```bash
# Backend health check
curl http://localhost:5000/api/health

# Should return:
{
  "status": "HEALTHY",
  "service": "EcoLoop E-Waste Circular Economy Platform API",
  "timestamp": "2026-08-13T..."
}
```

### Clear Browser Cache:
- Hard reload: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)

---

## 📊 Demo Data

The application includes fallback demo data:
- **7 Users** (including 2 vendors, 1 admin)
- **Sample E-Waste Items** with various statuses
- **Courses** on e-waste awareness
- **Community Posts** and discussions
- **Pickup Requests** and transactions

---

## 🌐 API Endpoints Available

Test these endpoints with Postman or curl:

### Public Endpoints
```bash
GET  http://localhost:5000/api/health
GET  http://localhost:5000/api/courses
GET  http://localhost:5000/api/leaderboard
```

### Protected Endpoints (require auth token)
```bash
GET  http://localhost:5000/api/auth/profile
POST http://localhost:5000/api/ewaste
GET  http://localhost:5000/api/ewaste/my
GET  http://localhost:5000/api/vendors
GET  http://localhost:5000/api/pickups
```

---

## 🔐 Authentication Notes

In **demo mode**, the app:
- Auto-creates user profiles
- Allows role switching via Portal Switcher
- Works without real Firebase credentials
- Uses demo tokens starting with `demo-token-`

For **production**, you need:
- Real Firebase project credentials
- MongoDB Atlas connection
- Update `.env` files with actual values

---

## 💡 Feature Highlights to Demonstrate

### 1. E-Waste Passport
- Submit item → View in "My E-Waste"
- Click item → See complete lifecycle timeline
- Chain of custody from submission to final processing

### 2. Real-Time Updates
- Open User portal in one browser tab
- Open Vendor portal in another tab
- Update status as vendor → See instant notification as user

### 3. Gamification
- Submit e-waste → Earn +10 points
- Complete processing → Earn +20 points
- Donate item → Earn +30 points
- Check leaderboard for ranking

### 4. Environmental Impact
- Navigate to Impact Dashboard
- See CO₂ saved, materials recovered
- View contribution charts

### 5. Vendor Map
- Go to "Nearby Vendors" as user
- See vendors plotted on map
- Click markers for vendor details
- Filter by category and distance

### 6. Admin Analytics
- Switch to Admin portal
- View category distribution pie chart
- See monthly trends line chart
- Geographic heat map of e-waste submissions

---

## 🎨 UI Features to Showcase

- **Glassmorphism Design**: Modern glass-effect cards
- **Gradient Accents**: Eco-friendly emerald/green theme
- **Responsive Layout**: Test on mobile viewport
- **Smooth Animations**: Hover effects and transitions
- **Loading States**: Skeleton screens while fetching
- **Empty States**: Helpful messages when no data
- **Toast Notifications**: Real-time feedback
- **Modal Dialogs**: E-Waste Passport, confirmations
- **Interactive Charts**: Recharts visualizations
- **Status Badges**: Color-coded item statuses

---

## 📱 Mobile Testing

Resize browser to mobile viewport or use DevTools:

1. Open DevTools (F12)
2. Click "Toggle Device Toolbar" (Ctrl+Shift+M)
3. Select mobile device (iPhone, Android)
4. Test responsive design

Features that adapt:
- Hamburger menu navigation
- Bottom sheet modals
- Touch-friendly buttons
- Stacked cards instead of grid
- Simplified charts for small screens

---

## 🎓 Presentation Tips

### For Demo/Hackathon:

1. **Start with Landing Page**
   - Explain the problem: 62M tonnes e-waste annually
   - Show how EcoLoop solves it

2. **Walk Through User Journey**
   - "I have an old laptop"
   - Add item → See value → Find vendor → Track pickup

3. **Show Vendor Perspective**
   - "I'm a recycler looking for inventory"
   - View map → Accept pickup → Process item → Earn revenue

4. **Demonstrate Admin Control**
   - Platform monitoring
   - Vendor verification
   - Analytics and insights

5. **Highlight Innovations**
   - E-Waste Passport (unique!)
   - AI classification
   - Environmental transparency
   - Complete circular economy tracking

6. **Show Impact**
   - Points and gamification
   - Personal impact dashboard
   - Leaderboard rankings
   - Community engagement

---

## 🛠️ Development Commands

### Frontend
```bash
cd client
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Run linter
```

### Backend
```bash
cd server
npm run dev      # Start dev server (auto-reload)
npm run build    # Compile TypeScript
npm run start    # Run compiled code
npm run seed     # Seed database with demo data
```

---

## 📞 Getting Help

### Check Logs

**Frontend (Browser Console):**
- F12 → Console tab
- Look for errors or warnings

**Backend (Terminal):**
- Server terminal shows all API requests
- Look for error messages or stack traces

### Common Issues

**Port Already in Use:**
```bash
# Windows: Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or use different port in .env
PORT=5001
```

**Module Not Found:**
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## ✨ Next Steps

After testing the demo:

1. **Set up MongoDB Atlas**
   - Create free cluster at mongodb.com/cloud/atlas
   - Get connection string
   - Update `server/.env` MONGODB_URI

2. **Set up Firebase**
   - Create project at console.firebase.google.com
   - Enable Authentication (Email/Password, Google)
   - Enable Storage
   - Download service account key
   - Update both `.env` files

3. **Seed Database**
   ```bash
   cd server
   npm run seed
   ```

4. **Enable AI Features**
   - Get Gemini API key from ai.google.dev
   - Add to `.env` files
   - AI image classification will activate

5. **Deploy to Production**
   - Frontend: Vercel, Netlify, or Firebase Hosting
   - Backend: Railway, Render, or Heroku
   - Database: MongoDB Atlas (already cloud)

---

## 🎉 You're All Set!

The platform is ready to use. Explore all features and enjoy building a sustainable future! ♻️

