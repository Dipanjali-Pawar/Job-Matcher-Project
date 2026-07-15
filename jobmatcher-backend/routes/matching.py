from fastapi import APIRouter
from database import get_connection


router = APIRouter()


@router.get("/matching-jobs/{user_id}")
def matching_jobs(user_id:int):

    connection = get_connection()

    cursor = connection.cursor(dictionary=True)


    # Get user skills

    cursor.execute(
        """
        SELECT skills
        FROM resumes
        WHERE user_id=%s
        ORDER BY id DESC
        LIMIT 1
        """,
        (user_id,)
    )


    resume = cursor.fetchone()


    if not resume:

        return {
            "message":"Resume not found"
        }


    user_skills = set(
        resume["skills"].lower().split(",")
    )


    # Get all jobs

    cursor.execute(
        "SELECT * FROM jobs"
    )


    jobs = cursor.fetchall()


    result = []


    for job in jobs:

        job_skills = set(
            job["skills"].lower().split(",")
        )


        common = user_skills.intersection(job_skills)


        match = (
            len(common) /
            len(job_skills)
        ) * 100


        result.append({

            "job_id":job["id"],
            "title":job["title"],
            "company":job["company"],
            "match_percentage":round(match)

        })


    cursor.close()
    connection.close()


    return result