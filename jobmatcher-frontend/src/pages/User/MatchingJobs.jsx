import { useEffect, useState } from "react";
import axios from "axios";


function MatchingJobs(){

const [jobs,setJobs] = useState([]);



useEffect(()=>{

getMatchingJobs();

},[]);




async function getMatchingJobs(){

try{

const user = JSON.parse(
localStorage.getItem("user")
);


const userId = user.user_id;


const response = await axios.get(

`http://127.0.0.1:8000/matching-jobs/${userId}`

);


console.log(response.data);


setJobs(response.data);



}

catch(error){

console.log(error);

alert("Unable to fetch matching jobs");

}

}





// Apply Job Function

async function applyJob(jobId){

try{

const user = JSON.parse(
localStorage.getItem("user")
);



await axios.post(

"http://127.0.0.1:8000/apply-job",

null,

{

params:{

user_id:user.user_id,

job_id:jobId

}

}

);



alert("Job Applied Successfully");


}

catch(error){

console.log(error);

alert("Unable to apply job");

}


}





return(

<div className="container mt-5">


<h2>
Matching Jobs 🤖
</h2>



<div className="row mt-4">


{

jobs.length > 0 ?


jobs.map((job)=>(


<div 
className="col-md-4 mb-4" 
key={job.job_id}
>


<div className="card shadow p-3">


<h4>
{job.title}
</h4>



<p>
<b>Company:</b> {job.company}
</p>



<h5 className="text-success">

Match: {job.match_percentage}%

</h5>




<button 

className="btn btn-primary"

onClick={()=>applyJob(job.job_id)}

>

Apply Now

</button>



</div>


</div>


))


:


(

<div className="alert alert-warning">

No Matching Jobs Found

</div>

)


}



</div>



</div>

)

}


export default MatchingJobs;