import { Link } from "react-router-dom";
import { useEffect, useState } from "react";


function UserHome(){

const [name,setName] = useState("Guest");


useEffect(()=>{

const user = JSON.parse(
localStorage.getItem("user")
);


if(user){

setName(user.name);

}


},[]);



return(

<div className="container mt-5">


<h1 className="text-center mb-4">
Welcome {name} 👋
</h1>


<p className="text-center lead mb-5">

Find jobs according to your skills and resume.

</p>



<div className="row">


{/* Resume Upload Card */}

<div className="col-md-4">

<div className="card shadow p-4 text-center">

<h3>
📄 Upload Resume
</h3>

<p>
Upload your resume and get AI based job recommendations.
</p>


<Link 
to="/user/upload-resume"
className="btn btn-primary"
>
Upload Resume
</Link>


</div>

</div>





{/* All Jobs Card */}

<div className="col-md-4">

<div className="card shadow p-4 text-center">


<h3>
💼 All Jobs
</h3>


<p>
Explore available job opportunities.
</p>


<Link 
to="/user/jobs"
className="btn btn-success"
>
View Jobs
</Link>


</div>

</div>





{/* Matching Jobs Card */}

<div className="col-md-4">

<div className="card shadow p-4 text-center">


<h3>
🤖 Matching Jobs
</h3>


<p>
Get jobs matched with your skills.
</p>


<Link 
to="/user/matching-jobs"
className="btn btn-warning"
>
Find Matches
</Link>


</div>

</div>



</div>


</div>

)

}


export default UserHome;