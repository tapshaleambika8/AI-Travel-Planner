import time
import os
import json
from sqlalchemy import text

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from google import genai
from fastapi import Depends
from sqlalchemy.orm import Session
from datetime import datetime, date, timedelta

from database import engine, Base, get_db
from models import Trip
# Load environment variables
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

# Create FastAPI application
app = FastAPI(
    title="WanderWise API",
    description="AI Powered Personalized Travel Planner",
    version="1.0.0"
)
# Create database tables automatically
Base.metadata.create_all(bind=engine)

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Travel request structure
class TripRequest(BaseModel):
    destination: str = Field(min_length=2)
    budget: float = Field(gt=0)
    travelers: int = Field(ge=1)
    startDate: str
    endDate: str
    interests: list[str]
    travelStyle: str


# Homepage
@app.get("/")
def home():
    return {
        "message": "Welcome to WanderWise API!",
        "status": "Backend is running"
    }


# Health check
@app.get("/health")
def health():
    return {
        "status": "healthy",
        "application": "WanderWise"
    }

# Database connection test
@app.get("/db-health")
def database_health(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))

        return {
            "status": "connected",
            "database": "SQLite",
            "message": "WanderWise database is working!"
        }

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
    
def build_demo_itinerary(trip):
    start = date.fromisoformat(trip.startDate)
    end = date.fromisoformat(trip.endDate)

    if end < start:
        raise HTTPException(
            status_code=400,
            detail="End date cannot be before start date."
        )

    total_days = (end - start).days + 1

    activities = [
        {
            "title": "Arrival and Local Exploration",
            "morning": "Arrive at your destination and check into accommodation.",
            "afternoon": "Explore nearby attractions and popular local areas.",
            "evening": "Enjoy a relaxing evening and explore local markets.",
            "food": "Try popular local vegetarian and regional dishes.",
            "transport": "Use local transport, cabs or public transport."
        },
        {
            "title": "Sightseeing and Adventures",
            "morning": "Visit popular sightseeing attractions.",
            "afternoon": "Explore cultural places and enjoy local activities.",
            "evening": "Visit a scenic location and enjoy the sunset.",
            "food": "Explore local restaurants and traditional cuisine.",
            "transport": "Use public transport or local taxis."
        },
        {
            "title": "Culture and Shopping",
            "morning": "Explore historical and cultural attractions.",
            "afternoon": "Visit local markets and shopping areas.",
            "evening": "Enjoy leisure activities and local experiences.",
            "food": "Try regional specialities.",
            "transport": "Use convenient local transportation."
        }
    ]

    daily_budget = round(trip.budget / total_days)

    days = []

    for i in range(total_days):
        activity = activities[i % len(activities)]

        days.append({
            "day": i + 1,
            "title": activity["title"],
            "morning": activity["morning"],
            "afternoon": activity["afternoon"],
            "evening": activity["evening"],
            "food": activity["food"],
            "transport": activity["transport"],
            "estimated_cost": daily_budget
        })

    return {
        "destination": trip.destination,
        "summary": f"A {total_days}-day trip to {trip.destination} planned according to your preferences.",
        "estimated_budget": trip.budget,
        "currency": "INR",
        "days": days,
        "accommodation": [
            "Budget-friendly hotels",
            "Guest houses",
            "Homestays"
        ],
        "travel_tips": [
            "Check weather conditions before travelling.",
            "Keep important travel documents with you.",
            "Confirm accommodation and transport prices before booking.",
            "Keep some extra money for unexpected expenses."
        ]
    }

# AI itinerary generation

@app.post("/generate-itinerary")
def generate_itinerary(
    trip: TripRequest,
    db: Session = Depends(get_db)
):
    try:
        # Generate demo itinerary
        itinerary = build_demo_itinerary(trip)

        # Create database record
        new_trip = Trip(
            destination=trip.destination,
            budget=trip.budget,
            travelers=trip.travelers,
            start_date=trip.startDate,
            end_date=trip.endDate,
            interests=trip.interests,
            travel_style=trip.travelStyle,
            itinerary=itinerary
        )

        # Save trip in database
        db.add(new_trip)
        db.commit()
        db.refresh(new_trip)

        return {
            "success": True,
            "message": "Itinerary generated and saved successfully!",
            "trip_id": new_trip.id,
            "itinerary": itinerary
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception as error:
        db.rollback()
        print("Trip generation error:", str(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to generate and save trip."
        )
# Get all saved trips
@app.get("/trips")
def get_all_trips(db: Session = Depends(get_db)):

    trips = db.query(Trip).order_by(Trip.id.desc()).all()

    return {
        "success": True,
        "total_trips": len(trips),
        "trips": [
            {
                "id": trip.id,
                "destination": trip.destination,
                "budget": trip.budget,
                "travelers": trip.travelers,
                "start_date": trip.start_date,
                "end_date": trip.end_date,
                "interests": trip.interests,
                "travel_style": trip.travel_style,
                "itinerary": trip.itinerary,
                "created_at": (
                    trip.created_at.isoformat()
                    if trip.created_at else None
                )
            }
            for trip in trips
        ]
    }
@app.delete("/trips/{trip_id}")
def delete_trip(
    trip_id: int,
    db: Session = Depends(get_db)
):
    trip = db.query(Trip).filter(Trip.id == trip_id).first()

    if not trip:
        raise HTTPException(
            status_code=404,
            detail="Trip not found."
        )

    try:
        db.delete(trip)
        db.commit()

        return {
            "success": True,
            "message": "Trip deleted successfully!"
        }

    except Exception as error:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Unable to delete trip."
        )