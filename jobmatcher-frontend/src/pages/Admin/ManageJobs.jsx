import { useState } from "react";
import axios from "axios";


function ManageJobs(){


const [job,setJob] = useState({

title:"",
company:"",
location:"",
skills:"",
description:"",
salary:""

});




function handleChange(e){

setJob({

...job,

[e.target.name]:e.target.value

});

}





async function handleSubmit(e){

e.preventDefault();


try{


const response = await axios.post(

"http://127.0.0.1:8000/add-job",

null,

{

params:job

}

);



alert(response.data.message);



setJob({

title:"",
company:"",
location:"",
skills:"",
description:"",
salary:""

});



}

catch(error){

console.log(error);

alert("Job Add Failed");

}


}





return(


<div className="container mt-5">


<div className="card shadow p-4">


<h2 className="mb-4">

Manage Jobs 💼

</h2>




<form onSubmit={handleSubmit}>


<label>
Job Title
</label>

<input

className="form-control mb-3"

name="title"

placeholder="Enter Job Title"

value={job.title}

onChange={handleChange}

/>





<label>
Company
</label>

<input

className="form-control mb-3"

name="company"

placeholder="Enter Company Name"

value={job.company}

onChange={handleChange}

/>





<label>
Location
</label>

<input

className="form-control mb-3"

name="location"

placeholder="Enter Location"

value={job.location}

onChange={handleChange}

/>





<label>
Required Skills
</label>

<input

className="form-control mb-3"

name="skills"

placeholder="Python, React, MySQL"

value={job.skills}

onChange={handleChange}

/>





<label>
Job Description
</label>

<textarea

className="form-control mb-3"

rows="4"

name="description"

placeholder="Enter Job Description"

value={job.description}

onChange={handleChange}

/>





<label>
Salary
</label>

<input

className="form-control mb-3"

name="salary"

placeholder="Enter Salary"

value={job.salary}

onChange={handleChange}

/>





<button className="btn btn-success">

Add Job

</button>



</form>


</div>


</div>


)

}


export default ManageJobs;