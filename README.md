# ✈️ AI Travel Planner

An AI-powered travel planning web application that helps users create personalized travel itineraries based on their destination, budget, travel dates, and number of travelers.

## 🚀 Project Overview

AI Travel Planner uses Google Gemini AI to generate customized travel plans, making trip planning easier, faster, and more convenient.

Users can enter their travel preferences and receive AI-generated itineraries. They can also save their trips and manage them through a user-friendly dashboard.

## ✨ Features

- AI-powered travel itinerary generation
- Personalized trip planning
- Destination and budget selection
- Travel date and traveler details
- Dashboard to view travel information
- My Trips section to manage saved trips
- Delete saved trips
- Responsive user interface

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- HTML
- CSS

**Backend**
- Python
- FastAPI

**AI Integration**
- Google Gemini API

**Tools**
- Visual Studio Code
- Git and GitHub

## 📂 Project Structure

```text
AI-Travel-Planner/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── app.py
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

*Note: Adjust the structure above if your actual filenames or folders differ.*

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/tapshaleambika8/AI-Travel-Planner.git
```

### 2. Setup Backend

```bash
cd AI-Travel-Planner/backend
```

Create and activate a Python virtual environment, then install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Start your backend using the actual application entry point and port configured in your project.

### 3. Setup Frontend

Open another terminal:

```bash
cd AI-Travel-Planner/frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal.

## 🔐 API Key Security

- Keep your Gemini API key inside the backend environment variables.
- Never upload your `.env` file.
- Do not expose secret API keys in frontend code.

## 🔮 Future Improvements

- User authentication
- Weather information integration
- Interactive maps and navigation
- Hotel and flight recommendations
- Export itinerary as PDF

## 👩‍💻 Developer

**Ambika Tapshale**

GitHub: [tapshaleambika8](https://github.com/tapshaleambika8)

## 📌 Project Status

Developed as an AI-powered web development project to explore full-stack development and Generative AI integration.

## 📸 Project Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.webp)

### Recent Trips
![Recent Trips](screenshots/recent-trips.webp)

### My Trips
![My Trips](screenshots/my-trips.webp)

### Generated AI Itinerary
![Generated Itinerary](screenshots/itinerary.webp)
