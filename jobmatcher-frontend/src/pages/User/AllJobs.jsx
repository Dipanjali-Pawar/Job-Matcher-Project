import { useEffect, useState } from "react";
import axios from "axios";


function AllJobs(){

const [jobs,setJobs] = useState([]);


useEffect(()=>{

getJobs();

},[]);



async function getJobs(){

try{

const response = await axios.get(
"http://127.0.0.1:8000/jobs"
);


setJobs(response.data);


}

catch(error){

console.log(error);

alert("Unable to fetch jobs");

}

}



// Apply Job Function

async function handleApply(jobId){

try{


const userId = 4;   // temporary user id


const response = await axios.post(

`http://127.0.0.1:8000/apply-job?user_id=${userId}&job_id=${jobId}`

);


alert(response.data.message);


}

catch(error){

console.log(error);

alert("Apply Failed");

}


}




return(

<div className="container mt-5">


<h2 className="mb-4">
Available Jobs 💼
</h2>



<div className="row">


{
jobs.map((job)=>(

<div className="col-md-4 mb-4" key={job.id}>


<div className="card shadow p-3">


<h4>
{job.title}
</h4>


<p>
<b>Company:</b> {job.company}
</p>


<p>
<b>Location:</b> {job.location}
</p>


<p>
<b>Skills:</b> {job.skills}
</p>


<p>
<b>Salary:</b> {job.salary}
</p>


<p>
{job.description}
</p>



<button

className="btn btn-primary"

onClick={()=>handleApply(job.id)}

>

Apply Now

</button>


</div>


</div>


))
}


</div>


</div>

)

}


export default AllJobs;