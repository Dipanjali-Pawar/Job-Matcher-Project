import { useEffect, useState } from "react";
import axios from "axios";


function MyApplications(){

const [applications,setApplications] = useState([]);


// temporary user id
const user_id = 4;


useEffect(()=>{

getApplications();

},[]);



async function getApplications(){

try{

const response = await axios.get(
`http://127.0.0.1:8000/my-applications/${user_id}`
);


setApplications(response.data);


}

catch(error){

console.log(error);

}

}




return(

<div className="container mt-5">


<h2>
My Applications 📋
</h2>



<table className="table table-bordered mt-4">


<thead>

<tr>

<th>
Job Title
</th>


<th>
Company
</th>


<th>
Location
</th>


<th>
Status
</th>


<th>
Applied Date
</th>


</tr>

</thead>



<tbody>


{
applications.map((app)=>(

<tr key={app.id}>


<td>
{app.title}
</td>


<td>
{app.company}
</td>


<td>
{app.location}
</td>


<td>

<span className="badge bg-info">

{app.status}

</span>

</td>


<td>
{app.applied_at}
</td>



</tr>

))
}



</tbody>


</table>



</div>

)

}


export default MyApplications;