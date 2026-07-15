from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

from routes import user
from routes import auth
from routes import resume
from routes import jobs
from routes import matching


app = FastAPI()
app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(user.router)
app.include_router(auth.router)
app.include_router(resume.router)
app.include_router(jobs.router)
app.include_router(matching.router)

@app.get("/")
def home():
    return {
        "message": "Job Matcher Backend Running"
    }


@app.get("/test-db")
def test_db():

    return {
        "message": "MySQL Connected Successfully"
    }