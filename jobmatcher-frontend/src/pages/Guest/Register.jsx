import { useState } from "react";
import axios from "axios";


function Register(){

const [user,setUser] = useState({

name:"",
email:"",
password:"",
role:"job_seeker"

});


function handleChange(e){

setUser({

...user,

[e.target.name]:e.target.value

});

}

async function handleSubmit(e){

e.preventDefault();

try{

const response = await axios.post(
"http://127.0.0.1:8000/register",
user
);


alert(response.data.message);


setUser({

name:"",
email:"",
password:"",
role:"job_seeker"

});


}

catch(error){

console.log(error.response);

alert(error.response?.data?.detail || "Registration Failed");

}

}


return(

<div className="container mt-5">

<div className="row align-items-center">


{/* Left Side Content */}

<div className="col-md-6">

<h1>
Welcome To Job Matcher
</h1>

<p className="lead">

Find your dream job using AI based
job matching system.

</p>

<p>

Upload your resume and get suitable job
recommendations.

</p>

</div>



{/* Right Side Form */}

<div className="col-md-6">


<div className="card shadow p-4">


<h2 className="text-center mb-4">
Create Account
</h2>


<form onSubmit={handleSubmit}>


<div className="mb-3">

<label>Name</label>

<input

className="form-control"

type="text"

name="name"

placeholder="Enter your name"

value={user.name}

onChange={handleChange}

/>

</div>



<div className="mb-3">

<label>Email</label>

<input

className="form-control"

type="email"

name="email"

placeholder="Enter your email"

value={user.email}

onChange={handleChange}

/>

</div>



<div className="mb-3">

<label>Password</label>

<input

className="form-control"

type="password"

name="password"

placeholder="Enter password"

value={user.password}

onChange={handleChange}

/>

</div>



<div className="mb-3">

<label>Select Role</label>


<select

className="form-control"

name="role"

value={user.role}

onChange={handleChange}

>

<option value="job_seeker">
Job Seeker
</option>


<option value="admin">
Admin
</option>


</select>


</div>



<button className="btn btn-primary w-100">

Register

</button>


</form>


</div>


</div>


</div>


</div>


)

}


export default Register;