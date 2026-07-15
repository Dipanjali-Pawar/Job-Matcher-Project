from fastapi import APIRouter, UploadFile, File, Form
import os

from database import get_connection


router = APIRouter()


UPLOAD_FOLDER = "uploads"


if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)



@router.post("/upload-resume")
def upload_resume(
    file: UploadFile = File(...),
    user_id: int = Form(...)
):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )


    # Save file
    with open(file_path, "wb") as f:
        f.write(file.file.read())


    # Save data in MySQL
    connection = get_connection()

    cursor = connection.cursor()

    query = """
    INSERT INTO resumes
    (user_id, file_name, file_path, skills)
    VALUES (%s,%s,%s,%s)
    """

    skills = "Python,Django,MySQL,React"


    values = (
    user_id,
    file.filename,
    file_path,
    skills
)


    cursor.execute(query, values)

    connection.commit()


    cursor.close()
    connection.close()



    return {
        "message":"Resume uploaded successfully",
        "file":file.filename
    }
# Get User Resume

@router.get("/user-resume/{user_id}")
def get_user_resume(user_id:int):

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    query = """
    SELECT 
    id,
    file_name,
    file_path,
    skills
    FROM resumes
    WHERE user_id=%s
    ORDER BY id DESC
    LIMIT 1
    """


    cursor.execute(query,(user_id,))


    resume = cursor.fetchall()


    cursor.close()
    connection.close()


    if len(resume) == 0:
        return {
            "message":"No resume found"
        }


    return resume[0]