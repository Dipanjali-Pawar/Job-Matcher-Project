from fastapi import APIRouter
from database import get_connection


router = APIRouter()


# Add Job

@router.post("/add-job")
def add_job(
    title:str,
    company:str,
    location:str,
    skills:str,
    description:str,
    salary:str
):

    connection = get_connection()

    cursor = connection.cursor()


    query = """
    INSERT INTO jobs
    (title, company, location, skills, description, salary)
    VALUES (%s,%s,%s,%s,%s,%s)
    """


    values = (
        title,
        company,
        location,
        skills,
        description,
        salary
    )


    cursor.execute(query, values)

    connection.commit()


    cursor.close()
    connection.close()


    return {
        "message":"Job added successfully"
    }



# Get All Jobs

@router.get("/jobs")
def get_jobs():

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    cursor.execute("SELECT * FROM jobs")


    jobs = cursor.fetchall()


    cursor.close()
    connection.close()


    return jobs



# Apply Job
@router.post("/apply-job")
def apply_job(
    user_id:int,
    job_id:int
):

    connection = get_connection()

    cursor = connection.cursor()

    query = """
    INSERT INTO applications
    (user_id, job_id)
    VALUES (%s,%s)
    """

    values = (
        user_id,
        job_id
    )

    cursor.execute(query, values)

    connection.commit()

    cursor.close()
    connection.close()

    return {
        "message":"Job applied successfully"
    }
@router.get("/applications")
def get_applications():

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    query = """
    SELECT 
    applications.id,
    users.name,
    users.email,
    jobs.title,
    jobs.company,
    applications.status,
    applications.applied_at

    FROM applications

    JOIN users
    ON applications.user_id = users.id

    JOIN jobs
    ON applications.job_id = jobs.id
    """


    cursor.execute(query)

    applications = cursor.fetchall()


    cursor.close()
    connection.close()


    return applications
# Update Application Status

@router.put("/update-application/{application_id}")
def update_application_status(
    application_id:int,
    status:str
):

    connection = get_connection()

    cursor = connection.cursor()


    query = """
    UPDATE applications
    SET status=%s
    WHERE id=%s
    """


    values = (
        status,
        application_id
    )


    cursor.execute(query, values)

    connection.commit()


    cursor.close()
    connection.close()


    return {
        "message":"Application status updated successfully"
    }

@router.get("/my-applications/{user_id}")
def get_my_applications(user_id:int):

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    query = """
    SELECT
    applications.id,
    jobs.title,
    jobs.company,
    jobs.location,
    applications.status,
    applications.applied_at

    FROM applications

    JOIN jobs
    ON applications.job_id = jobs.id

    WHERE applications.user_id=%s
    """


    cursor.execute(query,(user_id,))

    applications = cursor.fetchall()


    cursor.close()
    connection.close()


    return applications