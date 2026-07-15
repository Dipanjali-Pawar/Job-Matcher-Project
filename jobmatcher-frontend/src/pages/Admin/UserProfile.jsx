import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";


function UserProfile(){

const {id} = useParams();

const [user,setUser] = useState(null);
const [resume,setResume] = useState(null);



useEffect(()=>{

getProfile();

},[]);




async function getProfile(){

try{


const userResponse = await axios.get(
`http://127.0.0.1:8000/user-profile/${id}`
);


setUser(userResponse.data);



const resumeResponse = await axios.get(
`http://127.0.0.1:8000/user-resume/${id}`
);


setResume(resumeResponse.data);



}

catch(error){

console.log(error);

alert("Unable to load profile");

}

}





return(

<div className="container mt-5">


<h2>
👤 Candidate Profile
</h2>



{
user &&

<div className="card shadow p-4 mt-4">



<h4>
Name
</h4>

<p>
{user.name}
</p>




<h4>
Email
</h4>

<p>
{user.email}
</p>




<h4>
Contact
</h4>

<p>
{user.phone || "Not Added"}
</p>




<h4>
Role
</h4>

<p>
{user.role}
</p>




<h4>
Job Role
</h4>

<p>
{user.job_role || "Not Added"}
</p>




<h4>
Skills
</h4>

<p>
{user.skills || "Not Added"}
</p>




<h4>
Experience
</h4>

<p>
{user.experience || "Not Added"}
</p>




<hr/>

<h4>
Resume 📄
</h4>



{
resume && resume.file_name ?

<div>


<p>
{resume.file_name}
</p>



<a

href={`http://127.0.0.1:8000/${resume.file_path.replaceAll("\\","/")}`}

target="_blank"

className="btn btn-success"

>

View Resume

</a>



</div>

:

<p>
No Resume Uploaded
</p>

}




<br/>


<button className="btn btn-primary">

📞 Contact Candidate

</button>



</div>


}



</div>

)

}


export default UserProfile;