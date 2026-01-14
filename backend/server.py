from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============ MODELLI ============

# Orario giornaliero
class Orario(BaseModel):
    giorno: str
    orario: str

# Configurazione Pizzeria
class PizzeriaConfig(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    nome: str = "Pizzeria Da Carlo"
    slogan: str = "Pizza artigianale dal forno a legna"
    logo: str = ""
    telefono: str = ""
    whatsapp: str = ""
    email: str = ""
    indirizzo: str = ""
    citta: str = ""
    cap: str = ""
    googleMapsUrl: str = ""
    orari: List[Orario] = []
    linkPrivacy: str = "/privacy"
    linkCookie: str = "/cookie"

class PizzeriaConfigUpdate(BaseModel):
    nome: Optional[str] = None
    slogan: Optional[str] = None
    logo: Optional[str] = None
    telefono: Optional[str] = None
    whatsapp: Optional[str] = None
    email: Optional[str] = None
    indirizzo: Optional[str] = None
    citta: Optional[str] = None
    cap: Optional[str] = None
    googleMapsUrl: Optional[str] = None
    orari: Optional[List[Orario]] = None
    linkPrivacy: Optional[str] = None
    linkCookie: Optional[str] = None

# Pizza
class Pizza(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    nome: str
    ingredienti: str
    prezzo: float
    categoria: str = "classiche"  # classiche o speciali
    ordine: int = 0

class PizzaCreate(BaseModel):
    nome: str
    ingredienti: str
    prezzo: float
    categoria: str = "classiche"
    ordine: int = 0

class PizzaUpdate(BaseModel):
    nome: Optional[str] = None
    ingredienti: Optional[str] = None
    prezzo: Optional[float] = None
    categoria: Optional[str] = None
    ordine: Optional[int] = None


# ============ API CONFIGURAZIONE ============

@api_router.get("/config", response_model=PizzeriaConfig)
async def get_config():
    """Ottiene la configurazione della pizzeria"""
    config = await db.config.find_one({"_id": "pizzeria_config"})
    if config:
        config.pop("_id", None)
        return PizzeriaConfig(**config)
    # Ritorna configurazione default se non esiste
    return PizzeriaConfig()

@api_router.put("/config", response_model=PizzeriaConfig)
async def update_config(config_update: PizzeriaConfigUpdate):
    """Aggiorna la configurazione della pizzeria"""
    update_data = {k: v for k, v in config_update.model_dump().items() if v is not None}
    
    if update_data:
        # Converti orari in dict se presenti
        if "orari" in update_data:
            update_data["orari"] = [o.model_dump() if hasattr(o, 'model_dump') else o for o in update_data["orari"]]
        
        await db.config.update_one(
            {"_id": "pizzeria_config"},
            {"$set": update_data},
            upsert=True
        )
    
    return await get_config()


# ============ API PIZZE ============

@api_router.get("/pizze", response_model=List[Pizza])
async def get_pizze():
    """Ottiene tutte le pizze ordinate per categoria e ordine"""
    pizze = await db.pizze.find({}, {"_id": 0}).sort([("categoria", 1), ("ordine", 1)]).to_list(100)
    return [Pizza(**pizza) for pizza in pizze]

@api_router.post("/pizze", response_model=Pizza)
async def create_pizza(pizza_data: PizzaCreate):
    """Crea una nuova pizza"""
    pizza = Pizza(**pizza_data.model_dump())
    await db.pizze.insert_one(pizza.model_dump())
    return pizza

@api_router.put("/pizze/{pizza_id}", response_model=Pizza)
async def update_pizza(pizza_id: str, pizza_update: PizzaUpdate):
    """Aggiorna una pizza esistente"""
    update_data = {k: v for k, v in pizza_update.model_dump().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="Nessun dato da aggiornare")
    
    result = await db.pizze.update_one(
        {"id": pizza_id},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Pizza non trovata")
    
    pizza = await db.pizze.find_one({"id": pizza_id}, {"_id": 0})
    return Pizza(**pizza)

@api_router.delete("/pizze/{pizza_id}")
async def delete_pizza(pizza_id: str):
    """Elimina una pizza"""
    result = await db.pizze.delete_one({"id": pizza_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Pizza non trovata")
    
    return {"message": "Pizza eliminata con successo"}


# ============ API SEED DATA ============

@api_router.post("/seed")
async def seed_data():
    """Popola il database con dati iniziali (solo se vuoto)"""
    
    # Controlla se esistono già dati
    config_exists = await db.config.find_one({"_id": "pizzeria_config"})
    pizze_count = await db.pizze.count_documents({})
    
    if config_exists and pizze_count > 0:
        return {"message": "Dati già presenti nel database"}
    
    # Seed configurazione
    if not config_exists:
        default_config = {
            "_id": "pizzeria_config",
            "nome": "Pizzeria Da Carlo",
            "slogan": "Pizza artigianale dal forno a legna",
            "logo": "https://customer-assets.emergentagent.com/job_c93a797f-a5e2-463d-9763-4619590e4707/artifacts/zao1zuvg_image.png",
            "telefono": "+39 02 1234567",
            "whatsapp": "+39 333 1234567",
            "email": "info@pizzeriadacarlo.it",
            "indirizzo": "Via Roma 123",
            "citta": "Milano",
            "cap": "20100",
            "googleMapsUrl": "https://maps.google.com/?q=Via+Roma+123+Milano",
            "orari": [
                {"giorno": "Lunedì", "orario": "Chiuso"},
                {"giorno": "Martedì", "orario": "18:00 - 23:00"},
                {"giorno": "Mercoledì", "orario": "18:00 - 23:00"},
                {"giorno": "Giovedì", "orario": "18:00 - 23:00"},
                {"giorno": "Venerdì", "orario": "18:00 - 24:00"},
                {"giorno": "Sabato", "orario": "12:00 - 15:00, 18:00 - 24:00"},
                {"giorno": "Domenica", "orario": "12:00 - 15:00, 18:00 - 23:00"},
            ],
            "linkPrivacy": "/privacy",
            "linkCookie": "/cookie"
        }
        await db.config.insert_one(default_config)
    
    # Seed pizze
    if pizze_count == 0:
        pizze_default = [
            {"id": str(uuid.uuid4()), "nome": "Margherita", "ingredienti": "Pomodoro, mozzarella, basilico", "prezzo": 7.00, "categoria": "classiche", "ordine": 1},
            {"id": str(uuid.uuid4()), "nome": "Marinara", "ingredienti": "Pomodoro, aglio, origano", "prezzo": 6.00, "categoria": "classiche", "ordine": 2},
            {"id": str(uuid.uuid4()), "nome": "Diavola", "ingredienti": "Pomodoro, mozzarella, salame piccante", "prezzo": 9.00, "categoria": "classiche", "ordine": 3},
            {"id": str(uuid.uuid4()), "nome": "Quattro Formaggi", "ingredienti": "Mozzarella, gorgonzola, fontina, parmigiano", "prezzo": 10.00, "categoria": "classiche", "ordine": 4},
            {"id": str(uuid.uuid4()), "nome": "Capricciosa", "ingredienti": "Pomodoro, mozzarella, prosciutto cotto, funghi, carciofi, olive", "prezzo": 11.00, "categoria": "classiche", "ordine": 5},
            {"id": str(uuid.uuid4()), "nome": "Prosciutto e Funghi", "ingredienti": "Pomodoro, mozzarella, prosciutto cotto, funghi", "prezzo": 9.50, "categoria": "classiche", "ordine": 6},
            {"id": str(uuid.uuid4()), "nome": "Tonno e Cipolla", "ingredienti": "Pomodoro, mozzarella, tonno, cipolla rossa", "prezzo": 9.50, "categoria": "classiche", "ordine": 7},
            {"id": str(uuid.uuid4()), "nome": "Bufalina", "ingredienti": "Pomodoro San Marzano, mozzarella di bufala, basilico fresco", "prezzo": 12.00, "categoria": "speciali", "ordine": 1},
            {"id": str(uuid.uuid4()), "nome": "Tartufo", "ingredienti": "Mozzarella, funghi porcini, crema di tartufo, scaglie di parmigiano", "prezzo": 14.00, "categoria": "speciali", "ordine": 2},
            {"id": str(uuid.uuid4()), "nome": "Ortolana", "ingredienti": "Pomodoro, mozzarella, melanzane, zucchine, peperoni, cipolla", "prezzo": 10.00, "categoria": "speciali", "ordine": 3},
        ]
        await db.pizze.insert_many(pizze_default)
    
    return {"message": "Dati iniziali inseriti con successo"}


# ============ API STATUS (existing) ============

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

@api_router.get("/")
async def root():
    return {"message": "Pizzeria Da Carlo API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()