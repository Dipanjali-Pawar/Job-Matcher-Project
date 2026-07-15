from fastapi import APIRouter, HTTPException

from schemas import UserCreate
from models import create_user
from database import get_connection


router = APIRouter()



# Register User

@router.post("/register")
def register(user: UserCreate):

    try:

        create_user(
            user.name,
            user.email,
            user.password,
            user.role
        )


        return {
            "message": "User Registered Successfully"
        }


    except Exception as e:

        print(e)

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )





# Get Job Seekers For Admin

@router.get("/job-seekers")
def get_job_seekers():

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    query = """
    SELECT id, name, email, role
    FROM users
    WHERE role='job_seeker'
    """


    cursor.execute(query)


    users = cursor.fetchall()


    cursor.close()

    connection.close()


    return users
@router.get("/user-profile/{user_id}")
def get_user_profile(user_id:int):

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    query = """
    SELECT id, name, email, role
    FROM users
    WHERE id=%s
    """


    cursor.execute(query,(user_id,))


    user = cursor.fetchone()


    cursor.close()
    connection.close()


    return user
    # Get User Profile

@router.get("/my-profile/{user_id}")
def get_my_profile(user_id:int):

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    query = """
    SELECT id, name, email, role, phone, job_role, skills, experience
    FROM users
    WHERE id=%s
    """


    cursor.execute(query,(user_id,))


    user = cursor.fetchone()


    cursor.close()
    connection.close()


    return user





# Update User Profile

@router.put("/update-profile/{user_id}")
def update_profile(
    user_id:int,
    name:str,
    phone:str,
    job_role:str,
    skills:str,
    experience:str
):

    connection = get_connection()

    cursor = connection.cursor()


    query = """
    UPDATE users
    SET 
    name=%s,
    phone=%s,
    job_role=%s,
    skills=%s,
    experience=%s
    WHERE id=%s
    """


    values = (
        name,
        phone,
        job_role,
        skills,
        experience,
        user_id
    )


    cursor.execute(query,values)

    connection.commit()


    cursor.close()
    connection.close()


    return {
        "message":"Profile updated successfully"
    }
@router.put("/update-profile/{user_id}")
def update_profile(
    user_id:int,
    name:str,
    email:str,
    phone:str,
    job_role:str,
    skills:str,
    experience:str
):

    connection = get_connection()

    cursor = connection.cursor()


    query = """
    UPDATE users
    SET 
    name=%s,
    email=%s,
    phone=%s,
    job_role=%s,
    skills=%s,
    experience=%s
    WHERE id=%s
    """


    values = (
        name,
        email,
        phone,
        job_role,
        skills,
        experience,
        user_id
    )


    cursor.execute(query, values)

    connection.commit()


    cursor.close()
    connection.close()


    return {
        "message":"Profile updated successfully"
    }