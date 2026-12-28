# 🪔 Royal Hindu Wedding Invitation Platform with Admin Dashboard

A luxurious, culturally authentic, and fully dynamic **Hindu Wedding Invitation Platform** featuring an interactive digital invitation card experience and a secure **Admin Dashboard**.

Designed specifically for **traditional Indian Hindu weddings**, celebrating Vedic rituals, royal Rajasthani palace aesthetics, auspicious Muhurats, sacred Sanskrit mantras, and modern responsive web animations.

---

## 🌟 Key Highlights

- **Authentic Hindu Vedic Design**: Lord Ganesha invocations (*श्री गणेशाय नमः*), sacred ॐ, Kalash with coconut & mango leaves, Sacred Agni Kund for *Saat Phere*, brass Diyas, marigold *toran*, and royal Rajasthani archways (*Jharokhas*).
- **Multiple Wedding Invitations System**: Manage unlimited independent wedding invitations under custom URLs (e.g., `/invite/rahul-weds-priya`, `/invite/aditya-weds-ananya`, `/invite/aman-weds-kavya`).
- **Interactive Opening Experience**: Animated royal envelope opening with Lord Ganesha medallion, Sanskrit Shloka (*वक्रतुण्ड महाकाय...*), floral petal shower (*canvas-confetti* & animated falling petals), and soft Indian wedding Shehnai/Sitar instrumental music.
- **6 Ready-Made Royal Hindu Themes**:
  1. *Royal Maroon & Gold* (`#681C2D` & `#C5A15B`)
  2. *Ivory & Champagne* (`#FCF8F2` & `#DCC38A`)
  3. *Traditional Red & Gold* (`#8A141A` & `#D4AF37`)
  4. *Rajasthani Royal Wedding* (`#7A1F3D` & `#E07A28`)
  5. *Floral Pastel Wedding* (`#6D3843` & `#C88A75`)
  6. *Temple-Inspired Traditional* (`#541212` & `#E5A93C`)
- **Real-Time RSVP Tracking**: Guests confirm their attendance, guest count, and submit personal blessings directly into the database. Admin can filter, search, and export to CSV/Excel with one click.
- **WhatsApp Social Previews (Open Graph)**: Server-side rendering ensures WhatsApp and social media scrapers render the couple's photograph, names, auspicious wedding date, and venue.
- **Resilient Database Architecture**: Connects seamlessly to **MongoDB** (Atlas or local), with an automatic fallback to an embedded local document store in `./backend/data/db.json` so the app runs out-of-the-box with zero setup!

---

## 🏛️ Public Wedding Invitation Sections

1. **Opening Invitation Experience**: Animated envelope with Lord Ganesha, Sanskrit blessing, "Open Invitation" button, petal shower, and soft Shehnai.
2. **Hero Section**: Couple portraits, "We Are Getting Married", names in royal Cinzel and Playfair typography, date, and venue pills.
3. **Wedding Invitation Message**: Traditional Hindu blessings, parents' formal invitation wording, customizable elder notes.
4. **Bride & Groom Introduction**: Arched *Jharokha* portrait frames, parents' names, grandparents' names, and bio profiles separated by a lotus divider.
5. **Wedding Countdown Timer**: Live countdown calculating days, hours, minutes, and seconds until the auspicious Muhurat.
6. **Hindu Wedding Functions & Ceremonies**: Dynamic cards for *Ganesh Sthapana*, *Haldi*, *Mehendi*, *Sangeet Sandhya*, *Baraat Arrival*, *Saat Phere*, *Vidaai*, and *Reception* with dress codes, timings, and map links.
7. **Wedding Muhurat & Sacred Details**: Manually entered auspicious details (*Shubh Muhurat*, *Saat Phere Time*, *Tithi*, *Nakshatra*, *Panchang*).
8. **Family Introductions**: Grandparents, parents, siblings, and family blessings for both bride and groom.
9. **Wedding Photo Gallery**: Multi-category gallery with a full-screen Lightbox and previous/next navigation.
10. **Wedding Venue & Location**: Venue details, full address, embedded interactive Google Maps, "Get Directions" button, and direct WhatsApp contact button.
11. **RSVP Guest Confirmation**: Interactive form recording guest name, contact number, attendance status (*Yes / Maybe / No*), attendee count, and blessing message.
12. **Final Blessings & Closing**: Traditional *शुभम् भवतु* benediction, family gratitude, and one-click WhatsApp sharing.

---

## 🛡️ Admin Dashboard (`/admin`)

- **Secure Authentication**: Protected admin routes with JWT and bcrypt password hashing.
- **Dashboard Overview**: Summary statistics (Total Invitations, Published, Drafts, RSVPs Received, Confirmed Guests, Upcoming Weddings).
- **Wedding Invitation Management**: Create, edit, duplicate, toggle publish/unpublish, delete, and copy public URL slugs.
- **Ceremony Management**: Add unlimited custom rituals, reorder them, set dress codes, venues, timings, descriptions, and icon motifs.
- **Image Management**: Supports both local image storage (`/uploads`) and Cloudinary cloud uploads.
- **RSVP Management**: Live search, filtering by attendance, total guest calculation, and CSV export for Excel / Google Sheets.

---

## 🚀 Quick Start Guide

### 1. Default Admin Credentials
- **URL**: `http://localhost:5000/admin/login`
- **Email**: `admin@royalwedding.com`
- **Password**: `admin123`

### 2. Live Demo Invitations
- **Rahul & Priya (Royal Maroon & Gold)**: `http://localhost:5000/invite/rahul-weds-priya`
- **Aditya & Ananya (Rajasthani Royal)**: `http://localhost:5000/invite/aditya-weds-ananya`

### 3. Running the Server

#### Production Mode (Unified Backend & Frontend):
```bash
# Starts the server serving both backend APIs and the compiled frontend on port 5000
npm start
```

#### Development Mode:
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend (Vite)
cd frontend
npm run dev
```

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React, Canvas Confetti.
- **Backend**: Node.js, Express.js, REST APIs, Multer, Cloudinary SDK.
- **Database**: MongoDB Mongoose with built-in resilient file-based document fallback.
- **Authentication**: JSON Web Tokens (JWT) & bcrypt.js.
