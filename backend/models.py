
from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from datetime import datetime

from database import Base


class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)

    destination = Column(String, nullable=False)
    budget = Column(Float, nullable=False)
    travelers = Column(Integer, nullable=False)

    start_date = Column(String, nullable=False)
    end_date = Column(String, nullable=False)

    interests = Column(JSON, nullable=True)
    travel_style = Column(String, nullable=True)

    itinerary = Column(JSON, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
