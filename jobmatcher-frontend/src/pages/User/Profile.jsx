import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Profile(){

const [user,setUser] = useState(null);
const navigate = useNavigate();


useEffect(()=>{

getProfile();

},[]);



async function getProfile(){

try{

const loggedUser = JSON.parse(
localStorage.getItem("user")
);


const userId = loggedUser.user_id;


const response = await axios.get(
`http://127.0.0.1:8000/my-profile/${userId}`
);


setUser(response.data);


}

catch(error){

console.log(error);

alert("Unable to fetch profile");

}

}



return(

<div className="container mt-5">

<h2>
My Profile 👤
</h2>


{
user &&

<div className="card shadow p-4 mt-4">


<h4>
Name: {user.name}
</h4>


<p>
Email: {user.email}
</p>


<p>
Role: {user.role}
</p>


<p>
Phone: {user.phone || "Not Added"}
</p>


<p>
Job Role: {user.job_role || "Not Added"}
</p>


<p>
Skills: {user.skills || "Not Added"}
</p>


<p>
Experience: {user.experience || "Not Added"}
</p>

<button 
className="btn btn-primary"
onClick={()=>navigate("/user/edit-profile")}
>
Edit Profile
</button>


</div>

}


</div>

)

}


export default Profile;