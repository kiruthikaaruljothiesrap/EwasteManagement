# 🏗️ EcoLoop Platform Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                 │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐                    │
│  │   USER     │  │  VENDOR    │  │   ADMIN    │                    │
│  │  PORTAL    │  │  PORTAL    │  │  PORTAL    │                    │
│  └────────────┘  └────────────┘  └────────────┘                    │
│         │                │                │                          │
│         └────────────────┴────────────────┘                          │
│                          │                                           │
│              React 19 + TypeScript + Vite                           │
│              Tailwind CSS + React Router                            │
│                          │                                           │
└──────────────────────────┼───────────────────────────────────────────┘
                           │
                   HTTP/REST + WebSocket
                           │
┌──────────────────────────┼───────────────────────────────────────────┐
│                  API GATEWAY LAYER                                   │
│                          │                                           │
│              ┌───────────┴───────────┐                               │
│              │  Express.js Server    │                               │
│              │   + Socket.IO         │                               │
│              └───────────┬───────────┘                               │
│                          │                                           │
│         ┌────────────────┼────────────────┐                          │
│         │                │                │                          │
│    ┌────▼────┐     ┌────▼────┐     ┌────▼────┐                     │
│    │  Auth   │     │Business │     │Real-time│                     │
│    │Middleware│    │ Logic   │     │ Events  │                     │
│    └─────────┘     └─────────┘     └─────────┘                     │
│                                                                      │
└──────────────────────────┬───────────────────────────────────────────┘
                           │
                   ┌───────┴───────┐
                   │               │
┌──────────────────▼──┐  ┌────────▼──────────────┐
│   AUTHENTICATION    │  │   DATA LAYER          │
│                     │  │                       │
│  Firebase Auth      │  │  MongoDB Atlas        │
│  - Email/Password   │  │  - Users              │
│  - Google OAuth     │  │  - Vendors            │
│  - Token Mgmt       │  │  - E-Waste Items      │
│  - Session Control  │  │  - Transactions       │
│                     │  │  - Processing Records │
│  Firebase Admin SDK │  │  - Courses            │
│  - Token Verify     │  │  - Certificates       │
│  - User Management  │  │  - Community          │
└─────────────────────┘  │  - Messages           │
                         │  - Notifications      │
┌─────────────────────┐  │  - Analytics          │
│   FILE STORAGE      │  │                       │
│                     │  │  Mongoose ODM         │
│  Firebase Storage   │  │  GeoJSON Indexes      │
│  - E-Waste Images   │  │  Real-time Queries    │
│  - User Avatars     │  └───────────────────────┘
│  - Evidence Photos  │
│  - Course Content   │
│  - Certificates     │
└─────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                                 │
│                                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │ Google Maps  │  │ Gemini AI    │  │ Email Service│             │
│  │ API          │  │ (Image Class)│  │ (Future)     │             │
│  └──────────────┘  └──────────────┘  └──────────────┘             │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication Flow

```
┌─────────┐                                    ┌─────────────┐
│ Browser │                                    │   Firebase  │
│ Client  │                                    │    Auth     │
└────┬────┘                                    └──────┬──────┘
     │                                                │
     │ 1. Login (email/password)                     │
     ├──────────────────────────────────────────────>│
     │                                                │
     │ 2. Firebase ID Token                          │
     │<──────────────────────────────────────────────┤
     │                                                │
     │                                    ┌───────────┴────────┐
     │ 3. API Request                     │  Express Server    │
     │    Authorization: Bearer <token>   │                    │
     ├───────────────────────────────────>│                    │
     │                                    │  4. Verify Token   │
     │                                    │  (Firebase Admin)  │
     │                                    │         │          │
     │                                    │  5. Extract UID    │
     │                                    └─────────┬──────────┘
     │                                              │
     │                                    ┌─────────▼──────────┐
     │                                    │   MongoDB          │
     │                                    │                    │
     │                                    │ 6. Find User by    │
     │                                    │    firebaseUid     │
     │                                    │                    │
     │                                    │ 7. Check Role      │
     │                                    │   (USER/VENDOR/    │
     │                                    │    ADMIN)          │
     │                                    └─────────┬──────────┘
     │                                              │
     │ 8. Response + User Profile                  │
     │<─────────────────────────────────────────────┤
     │                                              │
```

---

## 📊 Data Flow: E-Waste Submission

```
┌────────┐                                              ┌──────────┐
│  User  │                                              │ Frontend │
│ Portal │                                              │  React   │
└───┬────┘                                              └────┬─────┘
    │                                                        │
    │ 1. Fill Form + Upload Image                          │
    ├───────────────────────────────────────────────────────>
    │                                                        │
    │                                              ┌─────────▼────────┐
    │                                              │ Firebase Storage │
    │ 2. Upload Image                              │                  │
    ├─────────────────────────────────────────────>│ Store Image      │
    │                                              │ Return URL       │
    │ 3. Image URL                                 └─────────┬────────┘
    │<──────────────────────────────────────────────────────┤
    │                                                        │
    │                                              ┌─────────▼────────┐
    │ 4. POST /api/ewaste                          │  Gemini AI       │
    │    (product details + image URL)             │  (optional)      │
    ├─────────────────────────────────────────────>│                  │
    │                                              │ 5. Classify      │
    │                                              │    Category      │
    │                                              │    Hazard Level  │
    │                                              │    Condition     │
    │                                              └─────────┬────────┘
    │                                                        │
    │                                              ┌─────────▼────────┐
    │                                              │  Backend Logic   │
    │                                              │                  │
    │                                              │ 6. Calculate:    │
    │                                              │   - Value Est.   │
    │                                              │   - Env. Impact  │
    │                                              │   - Hazard       │
    │                                              │                  │
    │                                              │ 7. Generate      │
    │                                              │    Passport ID   │
    │                                              │    (EWP-2026-XX) │
    │                                              └─────────┬────────┘
    │                                                        │
    │                                              ┌─────────▼────────┐
    │                                              │    MongoDB       │
    │                                              │                  │
    │                                              │ 8. Insert:       │
    │                                              │   - EwasteItem   │
    │                                              │   - Processing   │
    │                                              │     Record       │
    │                                              │   - Points Txn   │
    │                                              │                  │
    │                                              │ 9. Update User   │
    │                                              │    Points +10    │
    │                                              └─────────┬────────┘
    │                                                        │
    │ 10. Response: E-Waste Created                         │
    │<───────────────────────────────────────────────────────┤
    │    - Passport ID                                      │
    │    - Classification                                   │
    │    - Value Estimate                                   │
    │    - Env. Impact                                      │
    │                                                        │
    │                                              ┌─────────▼────────┐
    │                                              │   Socket.IO      │
    │ 11. Real-time Notification                   │                  │
    │<─────────────────────────────────────────────┤ Broadcast:       │
    │    "Item submitted successfully!"            │ - To User        │
    │                                              │ - To Nearby      │
    │                                              │   Vendors        │
    │                                              └──────────────────┘
```

---

## 🗺️ Geo-Spatial Vendor Matching

```
┌─────────────────────────────────────────────────────────────┐
│  User Submits E-Waste with Location                         │
│  Location: { type: "Point", coordinates: [78.12, 9.93] }   │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      │
        ┌─────────────▼────────────────┐
        │  MongoDB Geo Query           │
        │                              │
        │  db.vendors.find({           │
        │    location: {               │
        │      $near: {                │
        │        $geometry: {          │
        │          type: "Point",      │
        │          coordinates: [      │
        │            78.12, 9.93       │
        │          ]                   │
        │        },                    │
        │        $maxDistance: 25000   │  // 25km in meters
        │      }                       │
        │    },                        │
        │    verificationStatus:       │
        │      "VERIFIED",             │
        │    acceptedCategories:       │
        │      { $in: ["Laptop"] },    │
        │    isAvailable: true         │
        │  })                          │
        └─────────────┬────────────────┘
                      │
                      │
        ┌─────────────▼────────────────┐
        │  Results: Sorted by Distance │
        │                              │
        │  1. GreenTech Recycling      │
        │     Distance: 2.4 km         │
        │     Rating: 4.9 ⭐           │
        │     Categories: [Laptop,     │
        │                  Mobile...]  │
        │                              │
        │  2. EcoCircuit Solutions     │
        │     Distance: 5.8 km         │
        │     Rating: 4.7 ⭐           │
        │                              │
        │  3. ReUse TechHub            │
        │     Distance: 12.3 km        │
        │     Rating: 4.6 ⭐           │
        └─────────────┬────────────────┘
                      │
                      │
        ┌─────────────▼────────────────┐
        │  Render on Map + List        │
        │                              │
        │  🗺️ Interactive Map          │
        │     - Vendor Markers         │
        │     - User Location Pin      │
        │     - Distance Circles       │
        │                              │
        │  📋 Vendor Cards             │
        │     - Business Name          │
        │     - Distance               │
        │     - Rating                 │
        │     - [Request Pickup] Btn   │
        └──────────────────────────────┘
```

---

## 🔄 Real-Time Processing Updates

```
┌─────────┐                                      ┌─────────┐
│ Vendor  │                                      │  User   │
│ Portal  │                                      │ Portal  │
└────┬────┘                                      └────┬────┘
     │                                                │
     │ 1. Update Status: "PICKED_UP" → "RECYCLED"   │
     │                                                │
     │    POST /api/ewaste/:id/status                │
     ├──────────────────────────┐                    │
     │                          │                    │
     │                ┌─────────▼─────────┐          │
     │                │  Express Server   │          │
     │                │                   │          │
     │                │  2. Validate Auth │          │
     │                │  3. Check Role    │          │
     │                │  4. Update Status │          │
     │                │  5. Calculate:    │          │
     │                │     - Points      │          │
     │                │     - Env. Impact │          │
     │                └─────────┬─────────┘          │
     │                          │                    │
     │                ┌─────────▼─────────┐          │
     │                │    MongoDB        │          │
     │                │                   │          │
     │                │  6. Update Docs:  │          │
     │                │     - EwasteItem  │          │
     │                │     - Processing  │          │
     │                │       Record      │          │
     │                │     - User Points │          │
     │                │     - Env. Impact │          │
     │                └─────────┬─────────┘          │
     │                          │                    │
     │ 7. Response: Success     │                    │
     │<─────────────────────────┤                    │
     │                          │                    │
     │                ┌─────────▼─────────┐          │
     │                │   Socket.IO       │          │
     │                │                   │          │
     │                │  8. Emit Event:   │          │
     │                │  "pickup:status   │          │
     │                │   _changed"       │          │
     │                │                   │          │
     │                │  9. Broadcast to: │          │
     │                │     - User        │───────────>
     │                │     - Admin       │          │ 10. Real-time
     │                │     - Room/Conv   │          │     Notification
     │                └───────────────────┘          │
     │                                                │
     │                                                │ 11. Auto-refresh
     │                                                │     Dashboard
     │                                                │     - Status Badge
     │                                                │     - Timeline
     │                                                │     - Points Counter
     │                                                │
```

---

## 🎓 Course Completion & Certificate Issuance

```
┌──────────────────────────────────────────────────────────────┐
│  User Completes Course Modules + Quiz                        │
└───────────────────────┬──────────────────────────────────────┘
                        │
            ┌───────────▼───────────┐
            │  POST /api/courses/   │
            │       complete        │
            │                       │
            │  {                    │
            │    courseId,          │
            │    quizAnswers: [0,2] │
            │  }                    │
            └───────────┬───────────┘
                        │
            ┌───────────▼───────────┐
            │  Backend Validation   │
            │                       │
            │  1. Verify all        │
            │     modules completed │
            │  2. Check quiz score  │
            │     (must be >= 70%)  │
            │  3. Calculate points  │
            └───────────┬───────────┘
                        │
              ┌─────────▼─────────┐
              │  Quiz Score: 100% │
              │  Pass ✅          │
              └─────────┬─────────┘
                        │
            ┌───────────▼───────────┐
            │   Generate            │
            │   Certificate         │
            │                       │
            │  Certificate ID:      │
            │  EWA-2026-000123      │
            │                       │
            │  User: Aarav Sharma   │
            │  Course: E-Waste      │
            │          Basics       │
            │  Date: Aug 13, 2026   │
            └───────────┬───────────┘
                        │
            ┌───────────▼───────────┐
            │   MongoDB Insert      │
            │                       │
            │  - Certificate Doc    │
            │  - CourseProgress     │
            │    (isCompleted:true) │
            │  - Points Transaction │
            │    (+25 points)       │
            │  - User.points += 25  │
            └───────────┬───────────┘
                        │
            ┌───────────▼───────────┐
            │   Generate PDF        │
            │   (Future Feature)    │
            │                       │
            │   Upload to Firebase  │
            │   Storage             │
            │   Return URL          │
            └───────────┬───────────┘
                        │
            ┌───────────▼───────────┐
            │   Response to User    │
            │                       │
            │  {                    │
            │    success: true,     │
            │    certificate: {     │
            │      id,              │
            │      url,             │
            │      verificationUrl  │
            │    },                 │
            │    pointsEarned: 25   │
            │  }                    │
            └───────────┬───────────┘
                        │
          ┌─────────────▼─────────────┐
          │  Show Congratulations     │
          │  Modal with Certificate   │
          │                           │
          │  🎓 Certificate Available │
          │     in /certificates      │
          │                           │
          │  Shareable Link:          │
          │  ecoloop.org/verify/      │
          │  EWA-2026-000123          │
          └───────────────────────────┘
```

---

## 🎮 Gamification Engine

```
┌──────────────────────────────────────────┐
│         ACTIONS → POINTS → RANK          │
└────────────────┬─────────────────────────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
┌───▼────┐  ┌───▼────┐  ┌───▼────┐
│ Action │  │ Points │  │ Rank   │
│ Trigger│  │Calculation│Update  │
└───┬────┘  └───┬────┘  └───┬────┘
    │            │            │
    
┌───▼───────────────────────────────────────┐
│  POINT AWARD TRIGGERS                     │
│                                           │
│  ✅ Add E-Waste Item         → +10 pts   │
│  ♻️ Responsible Recycling    → +20 pts   │
│  🎁 Donate E-Waste           → +30 pts   │
│  🎓 Complete Course          → +25 pts   │
│  📝 Pass Quiz (>70%)         → +15 pts   │
│  💬 Quality Community Post   → +5 pts    │
│  🔧 Item Repaired (impact)   → +15 pts   │
│  📦 Pickup Completed         → +10 pts   │
└───────────────┬───────────────────────────┘
                │
    ┌───────────▼───────────┐
    │  MongoDB Transaction  │
    │                       │
    │  PointsTransaction:   │
    │  {                    │
    │    userId,            │
    │    points: 20,        │
    │    reason: "RECYCLE", │
    │    description: "...", │
    │    referenceId: "EWP" │
    │  }                    │
    │                       │
    │  User.points += 20    │
    └───────────┬───────────┘
                │
    ┌───────────▼───────────┐
    │  Leaderboard Update   │
    │                       │
    │  Aggregate Pipeline:  │
    │  1. Sort by points    │
    │  2. Group by region   │
    │  3. Assign ranks      │
    │  4. Cache results     │
    └───────────┬───────────┘
                │
    ┌───────────▼───────────┐
    │  Real-time Broadcast  │
    │                       │
    │  Socket.IO emit:      │
    │  "rank:updated"       │
    │                       │
    │  → User sees badge    │
    │  → Dashboard updates  │
    │  → Leaderboard refresh│
    └───────────────────────┘
```

---

## 📦 Module Structure

### Frontend (`client/src/`)

```
src/
├── components/
│   ├── Layout/
│   │   ├── Navbar.tsx           # Top navigation with portal switcher
│   │   ├── Sidebar.tsx          # Side navigation for dashboards
│   │   └── Footer.tsx           # Footer with links
│   │
│   └── EWaste/
│       ├── EwastePassportModal.tsx    # Digital passport viewer
│       ├── LifecycleTracker.tsx       # Status timeline
│       └── HazardAlert.tsx            # Hazard warning component
│
├── pages/
│   ├── LandingPage.tsx          # Public landing page
│   ├── LoginPage.tsx            # Authentication
│   ├── RegisterPage.tsx         # User registration
│   │
│   ├── UserDashboard.tsx        # User portal home
│   ├── AddEwastePage.tsx        # E-waste submission form
│   ├── MyEwastePage.tsx         # User's e-waste list
│   ├── NearbyVendorsPage.tsx    # Vendor map & list
│   ├── ImpactDashboard.tsx      # Environmental impact
│   │
│   ├── VendorDashboard.tsx      # Vendor portal home
│   ├── NearbyEwastePage.tsx     # E-waste map for vendors
│   ├── VendorProcessingPage.tsx # Processing management
│   │
│   ├── AdminDashboard.tsx       # Admin portal home
│   ├── VendorsManagement.tsx    # Vendor verification
│   │
│   ├── CalculatorPage.tsx       # Value & impact calculators
│   ├── AwarenessPage.tsx        # E-waste awareness info
│   ├── CoursesPage.tsx          # Course catalog
│   ├── CourseDetailPage.tsx     # Single course viewer
│   ├── CertificatesPage.tsx     # User certificates
│   ├── LeaderboardPage.tsx      # Rankings
│   ├── CommunityPage.tsx        # Forum
│   └── MessagesPage.tsx         # Messaging
│
├── context/
│   └── AuthContext.tsx          # Global auth state
│
├── services/
│   ├── api.ts                   # Axios instance with auth
│   └── aiService.ts             # AI classification service
│
├── types/
│   └── index.ts                 # TypeScript interfaces
│
├── firebase/
│   └── config.ts                # Firebase initialization
│
├── App.tsx                       # Main app with routing
└── main.tsx                      # Entry point
```

### Backend (`server/src/`)

```
src/
├── config/
│   ├── mongodb.ts               # MongoDB connection
│   └── firebase.ts              # Firebase Admin SDK
│
├── models/
│   ├── User.ts                  # User schema
│   ├── Vendor.ts                # Vendor schema
│   ├── EwasteItem.ts            # E-waste schema
│   ├── PickupRequest.ts         # Pickup schema
│   ├── Offer.ts                 # Offer schema
│   ├── Transaction.ts           # Transaction schema
│   ├── ProcessingRecord.ts      # Lifecycle tracking
│   ├── EnvironmentalImpact.ts   # Environmental metrics
│   ├── Course.ts                # Course schema
│   ├── CourseProgress.ts        # User progress
│   ├── Certificate.ts           # Certificate schema
│   ├── PointsTransaction.ts     # Points log
│   ├── CommunityPost.ts         # Forum post schema
│   ├── Comment.ts               # Comment schema
│   ├── Conversation.ts          # Message thread
│   ├── Message.ts               # Individual message
│   └── Notification.ts          # Notification schema
│
├── controllers/
│   ├── authController.ts        # Auth endpoints
│   ├── ewasteController.ts      # E-waste CRUD
│   ├── vendorController.ts      # Vendor management
│   ├── pickupController.ts      # Pickup operations
│   ├── offerController.ts       # Offer management
│   ├── transactionController.ts # Transactions
│   ├── courseController.ts      # Course management
│   ├── leaderboardController.ts # Rankings
│   ├── communityController.ts   # Forum operations
│   ├── messageController.ts     # Messaging
│   ├── notificationController.ts# Notifications
│   └── analyticsController.ts   # Platform analytics
│
├── routes/
│   ├── auth.routes.ts           # /api/auth/*
│   ├── ewaste.routes.ts         # /api/ewaste/*
│   ├── vendor.routes.ts         # /api/vendors/*
│   ├── pickup.routes.ts         # /api/pickups/*
│   ├── offer.routes.ts          # /api/offers/*
│   ├── transaction.routes.ts    # /api/transactions/*
│   ├── course.routes.ts         # /api/courses/*
│   ├── leaderboard.routes.ts    # /api/leaderboard/*
│   ├── community.routes.ts      # /api/community/*
│   ├── message.routes.ts        # /api/messages/*
│   ├── notification.routes.ts   # /api/notifications/*
│   └── analytics.routes.ts      # /api/analytics/*
│
├── middleware/
│   └── auth.ts                  # JWT verification & RBAC
│
├── scripts/
│   └── seed.ts                  # Database seeder
│
└── server.ts                     # Express + Socket.IO entry
```

---

## 🔒 Security Architecture

### 1. Authentication Layer
- Firebase ID token verification
- Token expiry handling
- Automatic token refresh
- Secure session management

### 2. Authorization Layer
- Role-based access control (RBAC)
- Endpoint-level permission checks
- Resource ownership verification
- Admin override capabilities

### 3. Data Protection
- Input validation and sanitization
- SQL/NoSQL injection prevention
- XSS protection
- CSRF tokens (future)
- Rate limiting per IP
- File upload restrictions

### 4. Privacy Controls
- Location data encryption
- PII access logging
- User consent management
- Data retention policies

---

## 📊 Performance Optimizations

### Frontend
- Code splitting with React.lazy
- Image lazy loading
- Debounced search inputs
- Virtual scrolling for large lists
- Memoized expensive computations
- Service worker for PWA (future)

### Backend
- MongoDB indexes on frequently queried fields
- Connection pooling
- Response caching
- Query optimization
- Pagination for large datasets
- Compression middleware

### Database
- Compound indexes
- Geospatial indexes (2dsphere)
- Covered queries where possible
- Aggregation pipeline optimization

---

## 🌐 Deployment Architecture (Production)

```
┌────────────────────────────────────────────────────────────┐
│                        CDN (Cloudflare)                     │
│                   Static Assets Delivery                    │
└────────────────────────┬───────────────────────────────────┘
                         │
        ┌────────────────┴────────────────┐
        │                                 │
┌───────▼────────┐              ┌────────▼────────┐
│   Vercel       │              │   Railway       │
│   (Frontend)   │              │   (Backend)     │
│                │              │                 │
│  React Build   │───REST───────│  Express Server │
│  Static Files  │              │  + Socket.IO    │
└────────────────┘              └────────┬────────┘
                                         │
                        ┌────────────────┴────────────────┐
                        │                                 │
                ┌───────▼─────────┐            ┌─────────▼────────┐
                │  MongoDB Atlas  │            │  Firebase        │
                │  (Database)     │            │  (Auth+Storage)  │
                │                 │            │                  │
                │  Cluster M10    │            │  Blaze Plan      │
                │  Multi-region   │            │                  │
                └─────────────────┘            └──────────────────┘
```

---

## 📈 Scalability Considerations

### Horizontal Scaling
- Stateless API design
- Session storage in MongoDB (not memory)
- Socket.IO with Redis adapter (future)
- Load balancer distribution

### Vertical Scaling
- Database sharding by region
- Read replicas for analytics
- Caching layer (Redis)
- CDN for assets

### Microservices Migration Path (Future)
- Auth service
- E-waste service
- Notification service
- Analytics service
- File processing service

---

## 🧪 Testing Strategy

### Unit Tests
- Model validation
- Business logic functions
- Utility functions
- Component rendering

### Integration Tests
- API endpoint tests
- Database operations
- Authentication flow
- File upload flow

### E2E Tests (Playwright/Cypress)
- Complete user journeys
- Portal switching
- Form submissions
- Real-time updates

---

This architecture supports **10,000+ concurrent users** and **millions of e-waste items** with proper optimization and scaling!

