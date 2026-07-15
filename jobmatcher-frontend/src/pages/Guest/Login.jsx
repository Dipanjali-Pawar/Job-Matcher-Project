import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Login(){
const navigate = useNavigate();
const [login,setLogin] = useState({

email:"",
password:""

});


function handleChange(e){

setLogin({

...login,

[e.target.name]:e.target.value

});

}


async function handleSubmit(e){

e.preventDefault();

try{

const response = await axios.post(
"http://127.0.0.1:8000/login",
null,
{
params:{
email: login.email,
password: login.password
}
}
);

alert(response.data.message);


// Save login user data

localStorage.setItem(
"user",
JSON.stringify(response.data)
);


// Role based redirect

if(response.data.role === "admin"){

    navigate("/admin/dashboard");

}
else{

    navigate("/user/home");

}


}

catch(error){

console.log(error.response);

alert(error.response?.data?.detail || "Login Failed");

}

}



return(

<div className="container mt-5">


<div className="row align-items-center">


{/* Left Side */}

<div className="col-md-6">


<h1>
Welcome Back To Job Matcher
</h1>


<p className="lead">

Login and find jobs according to your skills.

</p>


<p>

Upload resume, search jobs and get
smart job recommendations.

</p>


</div>



{/* Right Side Login Form */}

<div className="col-md-6">


<div className="card shadow p-4">


<h2 className="text-center mb-4">

Login

</h2>



<form onSubmit={handleSubmit}>


<div className="mb-3">

<label>Email</label>


<input

type="email"

className="form-control"

name="email"

placeholder="Enter email"

value={login.email}

onChange={handleChange}

/>


</div>




<div className="mb-3">

<label>Password</label>


<input

type="password"

className="form-control"

name="password"

placeholder="Enter password"

value={login.password}

onChange={handleChange}

/>


</div>



<button

className="btn btn-primary w-100"

>

Login

</button>



<p className="text-center mt-3">


Don't have an account?


<Link to="/register">

 Register

</Link>


</p>



</form>


</div>


</div>


</div>


</div>


)

}


export default Login;