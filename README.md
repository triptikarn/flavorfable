<div align="center">

# 🍽️ FlavorFable

### Taste the world, one recipe at a time.

A full-stack world-recipe web app — explore dishes from India, Italy, Japan and beyond,
save your favourites, and read seasonal food stories.

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

</div>

---

## ✨ Features

- **25 genuine recipes** — including 5 Bihari dishes like Litti Chokha and Champaran Mutton, alongside Italian, Japanese, ramen, desserts and more
- **Recipe detail pages** — ingredients, cooking time, servings and step-by-step method for every dish
- **Categories** — browse recipes by cuisine and type
- **Chef's Choice** — a hand-picked selection of popular dishes with ratings
- **Seasonal food blog** — stories of dishes people enjoy in their home place and season, each with a full description page
- **Favourites** — tap the heart on any recipe and find it saved in your account
- **User accounts** — sign up and log in with secure JWT authentication and bcrypt-hashed passwords
- **Account page** — your profile, photo and favourite recipes in one place
- **Animated food video** section and smooth scroll-reveal animations
- **Modern royal design** — cream and gold with deep-red accents, Lucide icons, fully responsive

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, React Router, Lucide Icons, CSS |
| Backend | Node.js, Express 5 |
| Database | MongoDB (Mongoose) |
| Auth | JWT (jsonwebtoken), bcryptjs |
| Email | Nodemailer |

## 📁 Project Structure

```
flavorfable/
├── frontend/
│   ├── public/            # dish & blog images, food video
│   └── src/
│       ├── Components/    # Navbar, Hero, Recipes, Categories, Blog, Footer…
│       ├── pages/         # Home, Login, Signup, Account, Forgot Password
│       └── data/          # recipes.js (25 recipes), blogs.js
└── backend/
    ├── models/            # User model
    ├── routes/            # auth routes (signup / login)
    └── index.js           # Express server entry point
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))

### 1. Clone the repository

```bash
git clone https://github.com/triptikarn/flavorfable.git
cd flavorfable
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

```bash
node index.js
```

The API runs at `http://localhost:5000`.

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Create a new account |
| POST | `/api/auth/login` | Log in and receive a JWT token |

## 🗺️ Roadmap

- [ ] Favourites synced to the database
- [ ] Forgot-password email flow
- [ ] Recipe search with filters
- [ ] Live deployment

## 👩‍💻 Author

**Tripti Karn** — Full Stack Developer

- GitHub: [@triptikarn](https://github.com/triptikarn)
- Portfolio: [triptikarn.github.io/portfolio](https://triptikarn.github.io/portfolio/)

---

<div align="center">

⭐ If you like this project, consider giving it a star!

</div>
