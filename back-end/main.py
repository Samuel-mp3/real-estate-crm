from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, SessionLocal
from models import Base, Lead

app = FastAPI()

# CORS (important for frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create DB tables
Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {"message": "API Working 🚀"}


@app.post("/leads/")
def create_lead(name: str, phone: str, email: str, status: str):
    db = SessionLocal()
    new_lead = Lead(name=name, phone=phone, email=email, status=status)
    db.add(new_lead)
    db.commit()
    db.refresh(new_lead)
    return {"message": "Lead Created Successfully"}


@app.get("/leads/")
def get_leads():
    db = SessionLocal()
    leads = db.query(Lead).all()
    return leads
    
@app.get("/leads/search/")
def search_leads(name: str):
    db = SessionLocal()
    return db.query(Lead).filter(Lead.name.contains(name)).all()


@app.put("/leads/{lead_id}")
def update_lead(lead_id: int, status: str):
    db = SessionLocal()
    lead = db.query(Lead).filter(Lead.id == lead_id).first()

    if not lead:
        return {"error": "Lead not found"}

    lead.status = status
    db.commit()
    return {"message": "Lead Updated Successfully"}


@app.delete("/leads/{lead_id}")
def delete_lead(lead_id: int):
    db = SessionLocal()
    lead = db.query(Lead).filter(Lead.id == lead_id).first()

    if not lead:
        return {"error": "Lead not found"}

    db.delete(lead)
    db.commit()
    return {"message": "Lead Deleted Successfully"}