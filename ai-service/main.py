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
    
    # High Risk Keywords
    high_risk_keywords = ["chest pain", "breathing", "heart", "stroke", "paralysis", "severe", "unconscious", "blood", "fainting"]
    # Medium Risk Keywords
    medium_risk_keywords = ["fever", "headache", "cough", "stomach pain", "vomiting", "diarrhea", "nausea", "dizziness", "migraine", "pain"]

    if any(k in symptoms for k in high_risk_keywords):
        risk_level = "High"
        advice = "This could be a serious condition. Please seek immediate medical attention or visit the nearest emergency room. Do not ignore these symptoms."
        if "breathing" in symptoms:
            suggested_doctors = ["Pulmonologist", "Emergency Medicine"]
        elif "heart" in symptoms or "chest pain" in symptoms:
            suggested_doctors = ["Cardiologist", "Emergency Medicine"]
        else:
            suggested_doctors = ["Emergency Medicine", "General Physician"]

    elif any(k in symptoms for k in medium_risk_keywords):
        risk_level = "Medium"
        if "stomach" in symptoms or "vomit" in symptoms or "diarrhea" in symptoms or "nausea" in symptoms:
            advice = "This could be a stomach infection, acidity or food poisoning. Stay hydrated with electrolytes and stick to a bland diet. If symptoms persist for more than 2 days, please consult a specialist."
            suggested_doctors = ["Gastroenterologist", "General Physician"]
        elif "cough" in symptoms or "cold" in symptoms:
            advice = "This may be a viral infection or allergies. Drink plenty of warm fluids, rest well, and you can take a cough syrup if needed. If your cough lasts more than a few days, consult a doctor."
            suggested_doctors = ["Pulmonologist", "ENT Specialist", "General Physician"]
        elif "fever" in symptoms or "headache" in symptoms:
            advice = "This may be a mild viral infection. Drink plenty of fluids, rest well, and you can take paracetamol if needed. If symptoms last more than 2 days, consult a doctor."
            suggested_doctors = ["General Physician", "Neurologist"]
        else:
            advice = "This seems to be a moderate issue. Take appropriate rest and monitor your symptoms. If they persist or worsen, consider seeing a doctor."
            suggested_doctors = ["General Physician"]
        
    return {
        "reply": advice,
        "risk_level": risk_level,
        "suggested_doctors": suggested_doctors
    }
