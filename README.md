# ♻️ EcoLoop - Smart E-Waste Management & Circular Economy Platform

<div align="center">

![EcoLoop Banner](https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1200&h=300)

**A Complete Full-Stack E-Waste Management Platform with Three Interconnected Portals**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb)](https://www.mongodb.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?logo=firebase)](https://firebase.google.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-Real--time-010101?logo=socket.io)](https://socket.io/)

</div>

---

## 🌍 Project Vision

EcoLoop transforms the entire e-waste lifecycle from **user → vendor → processing → environmental impact** into a transparent, trackable, and rewarding circular economy ecosystem.

### The Complete Journey

```
Identify E-Waste → Add Details → Upload Images → AI Classification
    ↓
Calculate Value → Environmental Impact → Choose SELL or DONATE
    ↓
Find Nearby Verified Vendor → Share Location → Schedule Pickup
    ↓
Vendor Collects → Inspection → Processing (Repair/Reuse/Recycle)
    ↓
Track Complete Lifecycle → Earn Points → Leaderboard → Impact Dashboard
```

---

## 🎯 Key Features

### 🔐 Three Interconnected Portals

#### 👤 **User Portal**
- Submit e-waste with images and product details
- **AI-powered** product classification and hazard detection
- Smart **value calculator** (resale, scrap, donation estimates)
- **Environmental impact calculator** with CO₂ and material recovery metrics
- Choose **SELL** or **DONATE**
- Find nearby verified vendors on **interactive map**
- Real-time **pickup tracking**
- **E-Waste Passport** - complete digital chain of custody
- **Gamification**: Points, leaderboard, achievements
- **Awareness Academy**: Courses, quizzes, certificates
- Personal **environmental impact dashboard**
- Community forum and messaging

#### 🏪 **Vendor / Recycler Portal**
- View nearby e-waste on **interactive map**
- Filter by category, distance, listing type
- Make **price offers** for SELL listings
- Accept **donation** pickup requests
- Schedule and manage pickups
- Update processing status with evidence images
- Track lifecycle: Repair → Reuse → Refurbish → Recycle → Dispose
- Vendor **analytics dashboard**
- Revenue, collection trends, category distribution
- Rating and verification system

#### 👨‍💼 **Admin Portal**
- **User management**: View, activate, deactivate
- **Vendor verification**: Approve, reject, suspend vendors
- Monitor **all e-waste items** and processing status
- **Platform-wide analytics**: Categories, geographic, monthly trends
- Upload and manage **awareness courses**
- Issue **digital certificates**
- **Community moderation**: Posts, comments, reports
- Configure **point values** and pricing rules
- View complete **audit logs**

---

## 🏗️ Technology Stack

### Frontend
- **React 19.2** with **TypeScript 6.0**
- **Vite 8.2** for blazing fast builds
- **Tailwind CSS 4.3** for modern UI
- **React Router 7** for navigation
- **Recharts** for data visualization
- **Lucide React** for icons
- **Socket.IO Client** for real-time updates
- **Axios** for API requests
- **Firebase SDK** for authentication

### Backend
- **Node.js** with **Express 4.21**
- **TypeScript 5.7**
- **MongoDB Atlas** with **Mongoose 8.10**
- **Firebase Admin SDK** for token verification
- **Socket.IO 4.8** for real-time communication
- **Helmet** for security
- **Express Rate Limit** for API protection
- **CORS** enabled for frontend integration

### Database & Storage
- **MongoDB Atlas** - Primary application database
- **Firebase Authentication** - Identity management
- **Firebase Storage** - Image and file uploads
- **GeoJSON** with **2dsphere indexes** for location queries

### AI & Intelligence
- **Google Gemini AI** integration for image classification
- Fallback rule-based classification system
- Smart value estimation algorithms
- Environmental impact calculation engine

---

## 📦 Installation & Setup

### Prerequisites
- **Node.js** 18+ and npm
- **MongoDB Atlas** account (or local MongoDB)
- **Firebase** project (optional for full features)
- **Google Gemini API** key (optional for AI features)

### 1. Clone Repository

```bash
git clone <repository-url>
cd ewaste
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/ecoloop
NODE_ENV=development
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account@project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYOUR_KEY\n-----END PRIVATE KEY-----\n"
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
```

### 3. Frontend Setup

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_API_BASE_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### 4. Seed Database (Optional)

```bash
cd server
npm run seed
```

This creates demo users, vendors, e-waste items, courses, and community posts.

### 5. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 6. Access Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/api/health

---

## 🚀 Demo Mode

The platform works **without MongoDB or Firebase** in demo/fallback mode!

- Demo authentication with role switching
- Sample data hardcoded in frontend
- Perfect for presentations and testing

### Demo Credentials

The platform auto-starts in demo mode. Use the **Portal Switcher** in the navbar to switch between:
- **USER Portal**
- **VENDOR Portal**
- **ADMIN Portal**

---

## 📱 Features in Detail

### 1. 🤖 AI E-Waste Scanner

Upload an image → AI detects:
- Product category (Mobile, Laptop, TV, etc.)
- Condition assessment
- Hazard level detection
- Recommended processing action

### 2. 💰 Smart Value Calculator

Input device details → Get instant estimates:
- **Resale value range**: ₹2,500 - ₹3,200
- **Scrap material value**: ₹1,100
- **Donation equivalent**: ₹2,850

Based on:
- Category, brand, model
- Age and condition
- Working status and damage level
- Current market rates

### 3. 🌎 Environmental Impact Calculator

Shows potential impact:
- **CO₂ Saved**: 2.8 kg per kg of e-waste recycled
- **Landfill Diverted**: 95% of device weight
- **Water Saved**: 140 liters per kg
- **Toxic Materials Prevented**: Heavy metals, chemicals
- **Materials Recovered**: Copper, gold, silver, aluminum, plastics

### 4. 📍 Location-Based Vendor Matching

- Uses browser **Geolocation API**
- **MongoDB 2dsphere** geo-queries
- Filters by:
  - Distance (within vendor service radius)
  - Accepted categories
  - Verification status
  - Availability
- **Privacy protected** until pickup assigned

### 5. 📘 E-Waste Passport

Every item gets unique ID: `EWP-2026-001245`

Tracks complete lifecycle:
- Submission details and images
- Classification and value assessment
- Vendor assignment
- Pickup scheduling
- Inspection results
- Processing method (Repair/Reuse/Recycle)
- Final outcome
- Environmental impact calculated

### 6. 🔄 Real-Time Updates

**Socket.IO** powers:
- Live pickup status changes
- New vendor offers notifications
- Message delivery
- Processing updates
- Community interactions

### 7. 🏆 Gamification System

Earn points for:
- **+10** Add e-waste item
- **+20** Responsible recycling completed
- **+30** Donate e-waste
- **+25** Complete awareness course
- **+15** Successful pickup
- **+10** Pass quiz

**Leaderboard** by:
- Area, City, District, State, National

### 8. 🎓 Awareness Academy

- Structured courses on e-waste management
- Video lessons and markdown content
- Interactive quizzes
- Progress tracking
- **Digital certificates** with verification IDs
- Certificate verification page

### 9. 👥 Community Forum

- Share recycling tips and success stories
- Ask questions, get answers
- Upload images
- Like, comment, report
- Admin moderation tools

### 10. 💬 Secure Messaging

- User ↔ Vendor conversations
- Admin announcements
- Real-time delivery
- Read receipts
- Image sharing

---

## 🔒 Security Features

### Authentication
- **Firebase Authentication** for identity
- **JWT token verification** on every API request
- **Role-based authorization** (User/Vendor/Admin)
- Protected frontend routes
- Protected backend endpoints

### Data Security
- **MongoDB validation** schemas
- Input sanitization and validation
- File type and size restrictions
- **Helmet.js** security headers
- **CORS** configuration
- Rate limiting on APIs

### Privacy
- Location shared only with assigned vendors
- Personal info visible only to authorized roles
- Admin access logged in audit trails

---

## 📊 Database Schema

### Core Collections

- **users** - User profiles with Firebase UID mapping
- **vendors** - Vendor business profiles
- **ewaste_items** - E-waste products with classification
- **pickup_requests** - Pickup scheduling and status
- **offers** - Vendor price offers
- **transactions** - Sale/donation records
- **processing_records** - Complete lifecycle tracking
- **environmental_impacts** - CO₂, materials recovery
- **courses** - Awareness academy content
- **course_progress** - User learning progress
- **certificates** - Digital certificates issued
- **points_transactions** - Gamification points log
- **community_posts** - Forum posts
- **comments** - Post comments
- **conversations** - Messaging threads
- **messages** - Individual messages
- **notifications** - User notifications

All use **MongoDB ObjectId** for references and **GeoJSON** for locations.

---

## 📈 API Endpoints

### Authentication
- `POST /api/auth/sync` - Create/update user profile
- `GET /api/auth/profile` - Get current user profile

### E-Waste
- `POST /api/ewaste` - Submit new e-waste item
- `GET /api/ewaste/my` - Get user's items
- `GET /api/ewaste` - Get all items (filtered)
- `GET /api/ewaste/:id` - Get item details + history
- `PATCH /api/ewaste/:id/status` - Update processing status

### Vendors
- `GET /api/vendors` - List verified vendors
- `GET /api/vendors/nearby` - Geo-query nearby vendors
- `POST /api/vendors` - Register vendor profile

### Pickups
- `POST /api/pickups` - Create pickup request
- `GET /api/pickups` - List pickups
- `PATCH /api/pickups/:id` - Update pickup status

### Offers
- `POST /api/offers` - Create vendor offer
- `GET /api/offers` - List offers
- `PATCH /api/offers/:id/accept` - Accept offer

### Courses
- `GET /api/courses` - List published courses
- `GET /api/courses/:id` - Get course details
- `POST /api/courses/progress` - Update progress
- `POST /api/courses/complete` - Complete course

### Leaderboard
- `GET /api/leaderboard` - Get ranked users

### Community
- `GET /api/community` - List posts
- `POST /api/community` - Create post
- `POST /api/community/:id/like` - Like post
- `POST /api/community/:id/comment` - Add comment

### Analytics
- `GET /api/analytics/overview` - Platform statistics
- `GET /api/analytics/categories` - Category distribution
- `GET /api/analytics/geographic` - Location analytics

### Messages
- `GET /api/messages` - List conversations
- `POST /api/messages` - Send message
- `PATCH /api/messages/:id/read` - Mark as read

### Notifications
- `GET /api/notifications` - List notifications
- `PATCH /api/notifications/:id/read` - Mark as read

---

## 🧪 Testing the Complete Workflow

### End-to-End Demonstration

1. **Start as User** (Portal Switcher → User Portal)
2. Navigate to **"Add E-Waste"**
3. Enter: Old Laptop, Working condition, Age 3 years
4. Upload image (or use placeholder)
5. See **AI classification**: "REUSE recommended"
6. View **estimated value**: ₹14,000 - ₹18,500
7. View **environmental impact**: 2.8 kg CO₂ saved
8. Choose **"SELL"**
9. Allow location → See nearby vendors on map
10. Select vendor → Request pickup

11. **Switch to Vendor Portal** (Portal Switcher → Vendor)
12. View incoming pickup request
13. Accept request → Schedule pickup
14. Mark status: **"PICKED_UP"**
15. Inspect item → Confirm condition
16. Update status: **"REPAIR" → "REUSED"**
17. Upload evidence images

18. **Switch back to User Portal**
19. See real-time notification
20. View **E-Waste Passport** - complete journey
21. See **+30 points** awarded
22. Check **Leaderboard** - rank updated
23. View **Impact Dashboard** - CO₂ and materials saved

24. **Switch to Admin Portal**
25. View platform-wide analytics
26. See transaction logged
27. View processing evidence
28. Monitor user and vendor activity

---

## 🎨 UI/UX Highlights

- **Modern glassmorphism design** with eco-friendly color palette
- **Responsive** on desktop, tablet, mobile
- **Dark theme** with emerald/green accents
- **Smooth animations** and transitions
- **Loading states** and skeletons
- **Empty states** with helpful messages
- **Toast notifications** for feedback
- **Interactive charts** (Recharts)
- **Interactive maps** (Leaflet/OpenStreetMap or Google Maps)
- **Modal dialogs** for E-Waste Passport
- **Progress bars** for course completion
- **Status badges** for item lifecycle
- **Avatar components** for users

---

## 🌟 Innovation Highlights

### What Makes EcoLoop Unique?

1. **Complete Circular Economy**: Not just disposal - tracks Repair, Reuse, Refurbish, Recycle
2. **Three-Portal Architecture**: User, Vendor, Admin on single backend
3. **E-Waste Passport**: Digital chain of custody for every item
4. **AI Classification**: Image-based product detection and hazard assessment
5. **Smart Calculators**: Real-time value and environmental impact
6. **Gamification**: Points, leaderboards, achievements
7. **Educational Platform**: Courses, quizzes, certificates
8. **Real-Time System**: Socket.IO for live updates
9. **Geographic Matching**: Location-based vendor discovery
10. **Environmental Transparency**: CO₂, material recovery, toxics prevented

---

## 📚 Documentation

### Project Structure

```
ewaste/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   │   ├── Layout/       # Navbar, Sidebar, Footer
│   │   │   └── EWaste/       # E-Waste specific components
│   │   ├── pages/            # Page components
│   │   ├── context/          # React contexts (Auth)
│   │   ├── services/         # API service, AI service
│   │   ├── types/            # TypeScript types
│   │   ├── firebase/         # Firebase config
│   │   └── App.tsx           # Main app with routing
│   ├── public/               # Static assets
│   └── package.json
│
├── server/                    # Node.js Backend
│   ├── src/
│   │   ├── config/           # MongoDB, Firebase config
│   │   ├── models/           # Mongoose schemas
│   │   ├── controllers/      # Request handlers
│   │   ├── routes/           # API routes
│   │   ├── middleware/       # Auth middleware
│   │   ├── scripts/          # Seed script
│   │   └── server.ts         # Express + Socket.IO server
│   └── package.json
│
└── README.md                  # This file
```

---

## 🚧 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] QR code scanning for quick item addition
- [ ] Bulk upload via CSV
- [ ] Payment gateway integration
- [ ] SMS notifications
- [ ] Push notifications
- [ ] Advanced analytics with ML predictions
- [ ] Vendor mobile app for field operations
- [ ] Blockchain-based certificate verification
- [ ] IoT integration for smart bins

---

## 🤝 Contributing

This is a **B.Tech final year project / Hackathon prototype**. Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Use for learning

---

## 📄 License

Educational project - use freely for learning and demonstration.

---

## 👥 Authors

Built with ♻️ for a sustainable future.

---

## 🙏 Acknowledgments

- **React** and **Vite** teams for amazing developer experience
- **MongoDB** for flexible NoSQL database
- **Firebase** for authentication and storage
- **Tailwind CSS** for beautiful UI framework
- **Socket.IO** for real-time capabilities
- **Lucide** for comprehensive icon library
- **Unsplash** for stunning environmental imagery
- **UN Global E-Waste Monitor** for environmental data references

---

## 📞 Support

For questions or support:
- Check the `/api/health` endpoint to verify backend is running
- Check browser console for frontend errors
- Ensure MongoDB connection string is correct
- Verify Firebase credentials in `.env` files

---

## ✅ Production Checklist

Before deploying to production:

- [ ] Replace demo Firebase credentials with real project
- [ ] Set up MongoDB Atlas cluster
- [ ] Configure Firebase Storage rules
- [ ] Enable Firebase Authentication providers
- [ ] Set strong CORS origins (remove *)
- [ ] Add rate limiting per user
- [ ] Enable HTTPS
- [ ] Add logging service (Winston/Morgan)
- [ ] Set up error monitoring (Sentry)
- [ ] Add database backups
- [ ] Configure CDN for static assets
- [ ] Add analytics (Google Analytics)
- [ ] Enable email notifications
- [ ] Add terms of service and privacy policy
- [ ] Implement GDPR compliance features

---

<div align="center">

### ♻️ **Don't Throw It. Track It. Reuse It. Recycle It.** ♻️

**Building a zero-waste circular economy, one device at a time.**

</div>
#   E w a s t e M a n a g e m e n t  
 