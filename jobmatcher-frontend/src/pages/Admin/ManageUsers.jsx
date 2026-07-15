import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function ManageUsers(){

const [users,setUsers] = useState([]);

const navigate = useNavigate();



useEffect(()=>{

getUsers();

},[]);




async function getUsers(){

try{

const response = await axios.get(
"http://127.0.0.1:8000/job-seekers"
);


setUsers(response.data);


}

catch(error){

console.log(error);

alert("Unable to fetch users");

}

}





return(

<div className="container mt-5">


<h2>
Manage Job Seekers 👥
</h2>




<div className="row mt-4">


{

users.length > 0 ?


users.map((user)=>(


<div 
className="col-md-4 mb-4"
key={user.id}
>


<div className="card shadow p-3 h-100">


<h5>
{user.name}
</h5>



<p>
<b>Email:</b> {user.email}
</p>



<p>
<b>Role:</b> {user.role}
</p>



<p>
<b>Phone:</b> {user.phone || "Not Added"}
</p>



<p>
<b>Skills:</b> {user.skills || "Not Added"}
</p>




<button

className="btn btn-primary"

onClick={()=>navigate(`/admin/profile/${user.id}`)}

>

View Profile

</button>



</div>


</div>


))


:


(

<div className="alert alert-warning">

No Job Seekers Found

</div>

)


}


</div>


</div>

)

}


export default ManageUsers;