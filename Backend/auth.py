from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta
from fastapi import APIRouter

app = FastAPI()
router = APIRouter()

# In-memory user store (replace with DB later)
users = {}

SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class User(BaseModel):
    name: str
    email: str
    password: str

class LoginData(BaseModel):
    email: str
    password: str

def create_token(email: str):
    expire = datetime.utcnow() + timedelta(hours=1)
    return jwt.encode({"sub": email, "exp": expire}, SECRET_KEY, algorithm=ALGORITHM)

@router.post("/signup")
def signup(user: User):
    if user.email in users:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_pw = pwd_context.hash(user.password)
    users[user.email] = {"name": user.name, "password": hashed_pw}
    token = create_token(user.email)
    return {"token": token, "name": user.name}

@router.post("/login")
def login(data: LoginData):
    user = users.get(data.email)
    if not user or not pwd_context.verify(data.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_token(data.email)
    return {"token": token, "name": user["name"]}

@router.post("/guest-login")
def guest_login():
    guest_email = "guest@smartserver.ai"
    guest_password = "guest123"

    if guest_email not in users:
        hashed_pw = pwd_context.hash(guest_password[:72])
        users[guest_email] = {"name": "Guest", "password": hashed_pw}

    token = create_token(guest_email)
    return {"token": token, "name": "Guest"}

# Register all routes
app.include_router(router)