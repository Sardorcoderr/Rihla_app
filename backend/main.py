"""Rihla backend (FastAPI + SQLite). Ishga tushirish: uvicorn main:app --port 8000"""
import base64, hashlib, hmac, json, os, secrets, sqlite3, time
from pathlib import Path
from typing import Literal
from fastapi import FastAPI, Header, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
try:  # .env faylini o'qish (loyiha ildizida)
    from dotenv import load_dotenv
    load_dotenv(ROOT / ".env")
except ImportError:
    pass

DB = os.getenv("RIHLA_DB", str(Path(__file__).parent / "rihla.db"))
SECRET = os.getenv("RIHLA_SECRET", "change-me-in-production").encode()
Role = Literal["user", "owner"]
ROLE_UZ = {"user": "Foydalanuvchi", "owner": "Business owner"}

def db():
    c = sqlite3.connect(DB); c.row_factory = sqlite3.Row; return c

with db() as c:
    c.executescript("""
    create table if not exists users(id integer primary key, name text, email text unique, salt text, pw text, role text);
    create table if not exists places(id integer primary key, owner_id integer, name text, city text, description text, created integer);""")

def hp(p, salt): return hashlib.pbkdf2_hmac("sha256", p.encode(), bytes.fromhex(salt), 120_000).hex()
def sign(b): return hmac.new(SECRET, b.encode(), "sha256").hexdigest()
def token(uid):
    b = base64.urlsafe_b64encode(json.dumps({"u": uid, "e": int(time.time()) + 7 * 86400}).encode()).decode()
    return b + "." + sign(b)
def pub(r): return {"name": r["name"], "email": r["email"], "role": r["role"]}

def current(authorization: str | None):
    try:
        b, sg = authorization.split()[1].split(".")
        assert hmac.compare_digest(sg, sign(b))
        d = json.loads(base64.urlsafe_b64decode(b)); assert d["e"] > time.time()
        with db() as c: r = c.execute("select * from users where id=?", (d["u"],)).fetchone()
        assert r
        return r
    except Exception:
        raise HTTPException(401, "Avval tizimga kiring")

class Reg(BaseModel):
    name: str = Field(min_length=1, max_length=60); email: str = Field(pattern=r"^\S+@\S+\.\S+$")
    password: str = Field(min_length=6, max_length=100); role: Role
class Login(BaseModel):
    email: str; password: str; role: Role
class NameIn(BaseModel):
    name: str = Field(min_length=1, max_length=60)
class PlaceIn(BaseModel):
    name: str = Field(min_length=1, max_length=80); city: str = Field(min_length=1, max_length=40)
    description: str = Field(min_length=1, max_length=1500)

app = FastAPI(title="Rihla API")

@app.get("/api/health")
def health(): return {"ok": True}

@app.get("/api/config")
def config():
    """Frontend uchun ochiq sozlamalar (2GIS MapGL kaliti .env dan olinadi)."""
    return {"dgisKey": os.getenv("DGIS_API_KEY", "").strip()}

@app.post("/api/register")
def register(b: Reg):
    salt = secrets.token_hex(16); email = b.email.strip().lower()
    try:
        with db() as c:
            cur = c.execute("insert into users(name,email,salt,pw,role) values(?,?,?,?,?)", (b.name.strip(), email, salt, hp(b.password, salt), b.role))
    except sqlite3.IntegrityError:
        raise HTTPException(409, "Bu email band")
    return {"token": token(cur.lastrowid), "user": {"name": b.name.strip(), "email": email, "role": b.role}}

@app.post("/api/login")
def login(b: Login):
    with db() as c: r = c.execute("select * from users where email=?", (b.email.strip().lower(),)).fetchone()
    if not r or not hmac.compare_digest(r["pw"], hp(b.password, r["salt"])):
        raise HTTPException(401, "Email yoki parol xato")
    if r["role"] != b.role:
        raise HTTPException(403, f"Bu hisob {ROLE_UZ[r['role']]} sifatida ochilgan")
    return {"token": token(r["id"]), "user": pub(r)}

@app.get("/api/me")
def me(authorization: str | None = Header(None)): return pub(current(authorization))

@app.put("/api/me")
def rename(b: NameIn, authorization: str | None = Header(None)):
    u = current(authorization)
    with db() as c: c.execute("update users set name=? where id=?", (b.name.strip(), u["id"]))
    return {"name": b.name.strip(), "email": u["email"], "role": u["role"]}

@app.get("/api/buses")
def buses():
    """Avtobus API proksi: kalit serverda qoladi. Sozlanmasa frontend demo ma'lumot ko'rsatadi."""
    import urllib.parse, urllib.request
    url, key = os.getenv("BUS_API_URL"), os.getenv("BUS_API_KEY")
    if not url: raise HTTPException(503, "BUS_API_URL sozlanmagan")
    if key: url += ("&" if "?" in url else "?") + urllib.parse.urlencode({os.getenv("BUS_API_KEY_PARAM", "key"): key})
    try:
        with urllib.request.urlopen(url, timeout=8) as r: return json.loads(r.read())
    except Exception: raise HTTPException(502, "Avtobus API javob bermadi")

@app.get("/api/places")
def places():
    with db() as c:
        rows = c.execute("select p.id,p.name,p.city,p.description,u.email owner_email from places p join users u on u.id=p.owner_id order by p.id").fetchall()
    return [dict(r) for r in rows]

@app.post("/api/places", status_code=201)
def add_place(b: PlaceIn, authorization: str | None = Header(None)):
    u = current(authorization)
    if u["role"] != "owner": raise HTTPException(403, "Joy qo\u2018shish faqat Business owner uchun")
    with db() as c:
        cur = c.execute("insert into places(owner_id,name,city,description,created) values(?,?,?,?,?)", (u["id"], b.name.strip(), b.city.strip(), b.description.strip(), int(time.time())))
    return {"id": cur.lastrowid}

@app.delete("/api/places/{pid}")
def del_place(pid: int, authorization: str | None = Header(None)):
    u = current(authorization)
    with db() as c:
        n = c.execute("delete from places where id=? and owner_id=?", (pid, u["id"])).rowcount
    if not n: raise HTTPException(404, "Joy topilmadi yoki sizga tegishli emas")
    return {"ok": True}

app.mount("/", StaticFiles(directory=ROOT / "frontend", html=True), name="web")
