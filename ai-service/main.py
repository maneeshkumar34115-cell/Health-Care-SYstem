from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="AI Health Assistant API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "service": "AI Engine"}

class SymptomRequest(BaseModel):
    symptoms: str

@app.post("/api/ai/chatbot")
def chat_with_ai(request: SymptomRequest):
    symptoms = request.symptoms.lower().strip()
    
    if symptoms in ["hi", "hello", "hey", "greetings"]:
        return {
            "reply": "Hello! I'm here to help you evaluate your symptoms. What seems to be bothering you today?",
            "risk_level": None,
            "suggested_doctors": []
        }
    
    # Default / Low Risk
    risk_level = "Low"
    advice = "This appears to be a minor issue. Ensure you are getting enough rest, staying hydrated, and eating well. Home remedies like taking it easy or drinking warm fluids might help. If you don't feel better soon, it's best to consult a doctor."
    suggested_doctors = ["General Physician"]
    
    # Advanced Triage & Symptom Analysis
    symptom_lower = symptoms.lower()
    
    # 1. High Risk / Emergency Check
    high_risk_keywords = ["chest pain", "breathing", "heart", "stroke", "paralysis", "severe", "unconscious", "blood", "fainting", "crushing"]
    
    if any(k in symptom_lower for k in high_risk_keywords):
        risk_level = "High"
        advice = "EMERGENCY WARNING: These symptoms indicate a potentially life-threatening condition. Please seek immediate medical attention, call an ambulance, or visit the nearest emergency room. Do not attempt to self-medicate."
        
        if "breathing" in symptom_lower:
            suggested_doctors = ["Pulmonologist", "Emergency Medicine"]
        elif "heart" in symptom_lower or "chest pain" in symptom_lower or "crushing" in symptom_lower:
            suggested_doctors = ["Cardiologist", "Emergency Medicine"]
        else:
            suggested_doctors = ["Emergency Medicine", "General Physician"]
            
        return {
            "reply": advice,
            "risk_level": risk_level,
            "suggested_doctors": suggested_doctors
        }

    # 2. Symptom Analysis for Moderate/Mild cases
    risk_level = "Medium" 
    
    # Track detected symptoms
    detected = {
        "fever": any(k in symptom_lower for k in ["fever", "temperature", "hot"]),
        "headache": any(k in symptom_lower for k in ["headache", "migraine", "head pain"]),
        "stomach": any(k in symptom_lower for k in ["stomach", "vomit", "diarrhea", "nausea", "belly"]),
        "cold_allergy": any(k in symptom_lower for k in ["cough", "cold", "sneeze", "allergy", "runny nose"]),
        "pain": any(k in symptom_lower for k in ["muscle ache", "body ache", "backache", "toothache"])
    }

    # Build targeted advice and OTC suggestions
    advice_parts = []
    med_suggestions = []
    suggested_doctors = ["General Physician"]
    
    if detected["fever"] or detected["headache"] or detected["pain"]:
        advice_parts.append("For your fever/pain, ensure you rest in a cool environment and apply a cold compress if needed.")
        med_suggestions.append("• Paracetamol (500mg) - Take 1 tablet every 6-8 hours as needed for fever/pain.")
        med_suggestions.append("• Ibuprofen (400mg) - Can be used as an alternative for stronger inflammation or body aches (take with food).")
        if detected["headache"]: suggested_doctors.append("Neurologist")

    if detected["stomach"]:
        advice_parts.append("For your stomach discomfort, stay hydrated with oral rehydration salts (ORS) and stick to a bland diet (BRAT diet: bananas, rice, applesauce, toast).")
        med_suggestions.append("• Omeprazole (20mg) - Take 1 capsule before breakfast if you are experiencing severe acidity or reflux.")
        suggested_doctors.append("Gastroenterologist")
        
    if detected["cold_allergy"]:
        advice_parts.append("For cold/allergy symptoms, try steam inhalation, gargling with warm salt water, and drinking plenty of warm fluids.")
        med_suggestions.append("• Cetirizine (10mg) - Take 1 tablet at night to relieve a runny nose, sneezing, or allergies.")
        suggested_doctors.append("ENT Specialist")

    if not any(detected.values()):
        risk_level = "Low"
        advice = "It seems you have mild symptoms. Ensure you are getting enough rest, staying hydrated, and eating well. Home remedies like taking it easy or drinking warm fluids might help."
    else:
        # Construct final advice
        advice = "Based on your symptoms, here is some safe home treatment advice:\n\n"
        advice += "\n".join(advice_parts)
        advice += "\n\nSuggested basic OTC (Over-The-Counter) Medicines:\n" + "\n".join(med_suggestions)
        advice += "\n\n⚠️ IMPORTANT: Only take these basic medicines if you do not have severe allergies. If your symptoms persist for more than 2-3 days, worsen, or are accompanied by extreme fatigue, PLEASE CONSULT A DOCTOR immediately."

    # Deduplicate doctors
    suggested_doctors = list(dict.fromkeys(suggested_doctors))
        
    return {
        "reply": advice,
        "risk_level": risk_level,
        "suggested_doctors": suggested_doctors
    }
