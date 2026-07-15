import { useEffect, useState } from "react";
import axios from "axios";


function ManageApplications(){

const [applications,setApplications] = useState([]);



useEffect(()=>{

getApplications();

},[]);




// Get Applications

async function getApplications(){

try{

const response = await axios.get(
"http://127.0.0.1:8000/applications"
);


setApplications(response.data);


}

catch(error){

console.log(error);

alert("Unable to fetch applications");

}

}





// Update Status

async function updateStatus(id,status){

try{


await axios.put(

`http://127.0.0.1:8000/update-application/${id}?status=${status}`

);



alert("Status Updated Successfully");


// Refresh table

getApplications();


}

catch(error){

console.log(error);

alert("Unable to update status");

}


}





return(

<div className="container mt-5">


<h2>
Manage Applications 📋
</h2>



<div className="table-responsive">


<table className="table table-bordered table-hover mt-4">


<thead className="table-dark">

<tr>

<th>Name</th>

<th>Email</th>

<th>Job Title</th>

<th>Company</th>

<th>Status</th>

<th>Applied Date</th>

<th>Action</th>


</tr>

</thead>





<tbody>


{

applications.length > 0 ?


applications.map((app)=>(


<tr key={app.id}>


<td>
{app.name}
</td>


<td>
{app.email}
</td>


<td>
{app.title}
</td>


<td>
{app.company}
</td>



<td>

<span className="badge bg-warning">

{app.status}

</span>

</td>




<td>

{app.applied_at}

</td>





<td>


<button

className="btn btn-success btn-sm me-2 mb-1"

onClick={()=>updateStatus(app.id,"Shortlisted")}

>

Shortlist

</button>




<button

className="btn btn-danger btn-sm mb-1"

onClick={()=>updateStatus(app.id,"Rejected")}

>

Reject

</button>



</td>



</tr>


))


:

(

<tr>

<td colSpan="7" className="text-center">

No Applications Found

</td>

</tr>

)


}



</tbody>


</table>


</div>


</div>

)

}


export default ManageApplications;