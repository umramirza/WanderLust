# 🌍 Wanderlust — Explore. Experience. Escape.

> A full-stack travel listing platform where wanderers discover and share extraordinary stays across the globe.

---

## ✨ About The Project

**Wanderlust** is a full-stack web application inspired by Airbnb, built for travelers who love discovering unique places to stay. Users can browse listings, create their own stays, leave reviews, and manage their accounts — all in one seamless experience.

Whether you're looking for a cozy mountain cabin or a beachside villa, Wanderlust brings the world's most beautiful destinations to your fingertips.

---

## 🚀 Features

- 🏠 **Browse Listings** — Explore travel stays with images, descriptions, and pricing
- ➕ **Create & Manage Listings** — Add your own property with full CRUD operations
- ⭐ **Reviews & Ratings** — Leave honest reviews on places you've visited
- 🔐 **User Authentication** — Secure sign up, login & logout with Passport.js
- 🛡️ **Authorization** — Only owners can edit or delete their listings/reviews
- 🗺️ **Map Integration** — Visualize listing locations on an interactive map
- 📱 **Responsive Design** — Fully mobile-friendly UI
- ☁️ **Cloud Image Upload** — Upload listing photos via Cloudinary
- 🔔 **Flash Messages** — Real-time success/error notifications

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | EJS, Bootstrap 5, CSS3 |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Authentication** | Passport.js (Local Strategy) |
| **Image Storage** | Cloudinary + Multer |
| **Maps** | Mapbox GL JS |
| **Session** | express-session, connect-mongo |
| **Validation** | Joi |
| **Environment** | dotenv |

---

## 📁 Project Structure

```
Wanderlust/
├── controller/
│   ├── listing.js       # Listing logic
│   ├── review.js        # Review logic
│   └── user.js          # User auth logic
├── models/
│   ├── listing.js       # Listing schema
│   ├── review.js        # Review schema
│   └── user.js          # User schema
├── routes/
│   ├── listing.js       # Listing routes
│   ├── review.js        # Review routes
│   └── user.js          # Auth routes
├── views/               # EJS templates
├── public/              # Static assets (CSS, JS)
├── utils/               # Error handling utilities
├── middleware.js        # Custom middlewares
├── cloudConfig.js       # Cloudinary config
├── schema.js            # Joi validation schemas
├── app.js               # Main entry point
└── .env                 # Environment variables
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/) or a [MongoDB Atlas](https://cloud.mongodb.com/) account
- [Cloudinary](https://cloudinary.com/) account
- [Mapbox](https://www.mapbox.com/) account

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/wanderlust.git
cd wanderlust
```

2. **Install dependencies**
```bash
npm install
```

3. **Create a `.env` file** in the root directory
```env
MONGO_URL=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/wanderlust
SECRET=your_session_secret_key

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret

MAP_TOKEN=your_mapbox_token
```

4. **Run the application**
```bash
nodemon app.js
```

5. **Open in browser**
```
http://localhost:8080
```

---

## 🌐 Live Demo

> 🔗 [https://wanderlust-ohc1.onrender.com](#)

---



## 🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit a pull request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Umra** — [@mirzaumra0@gmail.com](https://github.com/umramirza)

> *"The world is a book, and those who do not travel read only one page."* — Saint Augustine

---

<p align="center">Made with ❤️ and lots of ☕</p>
