from fastapi import APIRouter, HTTPException

from models import login_user


router = APIRouter()


@router.post("/login")
def login(email: str, password: str):

    user = login_user(email, password)

    if user:

        return {
            "message": "Login Successful",
            "user_id": user["id"],
            "name": user["name"],
            "role": user["role"]
        }


    raise HTTPException(
        status_code=401,
        detail="Invalid Email or Password"
    )