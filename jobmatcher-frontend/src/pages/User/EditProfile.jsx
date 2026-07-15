import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function EditProfile(){

const navigate = useNavigate();


const [profile,setProfile] = useState({

name:"",
email:"",
phone:"",
job_role:"",
skills:"",
experience:""

});



useEffect(()=>{

getProfile();

},[]);




async function getProfile(){

const user = JSON.parse(
localStorage.getItem("user")
);


const response = await axios.get(
`http://127.0.0.1:8000/my-profile/${user.user_id}`
);


setProfile({

name:response.data.name,
email:response.data.email,
phone:response.data.phone || "",
job_role:response.data.job_role || "",
skills:response.data.skills || "",
experience:response.data.experience || ""

});


}




function handleChange(e){

setProfile({

...profile,

[e.target.name]:e.target.value

});

}





async function updateProfile(e){

e.preventDefault();


const user = JSON.parse(
localStorage.getItem("user")
);



try{


await axios.put(

`http://127.0.0.1:8000/update-profile/${user.user_id}`,

null,

{

params:{

name:profile.name,
email:profile.email,
phone:profile.phone,
job_role:profile.job_role,
skills:profile.skills,
experience:profile.experience

}

}

);



alert("Profile Updated Successfully");


navigate("/user/profile");



}

catch(error){

console.log(error);

alert("Update Failed");

}


}





return(

<div className="container mt-5">


<h2>
Edit Profile ✏️
</h2>



<form 
className="card shadow p-4 mt-4"
onSubmit={updateProfile}
>


<div className="mb-3">

<label>Name</label>

<input

className="form-control"

name="name"

value={profile.name}

onChange={handleChange}

/>

</div>

<div className="mb-3">

<label>Email</label>

<input

className="form-control"

name="email"

value={profile.email}

onChange={handleChange}

/>

</div>




<div className="mb-3">

<label>Phone</label>

<input

className="form-control"

name="phone"

value={profile.phone}

onChange={handleChange}

/>

</div>




<div className="mb-3">

<label>Job Role</label>

<input

className="form-control"

name="job_role"

value={profile.job_role}

onChange={handleChange}

/>

</div>




<div className="mb-3">

<label>Skills</label>

<input

className="form-control"

name="skills"

value={profile.skills}

onChange={handleChange}

/>

</div>




<div className="mb-3">

<label>Experience</label>

<input

className="form-control"

name="experience"

value={profile.experience}

onChange={handleChange}

/>

</div>




<button className="btn btn-success">

Update Profile

</button>



</form>


</div>

)

}


export default EditProfile;