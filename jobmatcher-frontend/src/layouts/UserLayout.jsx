import { Link, Outlet, useNavigate } from "react-router-dom";


function UserLayout(){

const navigate = useNavigate();


function logout(){

localStorage.removeItem("user");

navigate("/login");

}



return(

<div>


<nav className="navbar navbar-expand-lg navbar-dark bg-primary">


<div className="container">



<Link 
className="navbar-brand"
to="/user/home"
>

Job Matcher

</Link>




<button

className="navbar-toggler"

type="button"

data-bs-toggle="collapse"

data-bs-target="#userNavbar"

>

<span className="navbar-toggler-icon"></span>

</button>





<div 

className="collapse navbar-collapse"

id="userNavbar"

>



<ul className="navbar-nav ms-auto">



<li className="nav-item">

<Link 

className="nav-link"

to="/user/home"

>

Home

</Link>

</li>





<li className="nav-item">

<Link 

className="nav-link"

to="/user/upload-resume"

>

Resume Upload

</Link>

</li>





<li className="nav-item">

<Link 

className="nav-link"

to="/user/jobs"

>

All Jobs

</Link>

</li>





<li className="nav-item">

<Link 

className="nav-link"

to="/user/matching-jobs"

>

Matching Jobs

</Link>

</li>





<li className="nav-item">

<Link 

className="nav-link"

to="/user/profile"

>

My Profile

</Link>

</li>





<li className="nav-item">

<Link 

className="nav-link"

to="/user/my-applications"

>

My Applications

</Link>

</li>





<li className="nav-item">

<button

className="btn btn-link nav-link text-white"

onClick={logout}

>

Logout

</button>

</li>




</ul>


</div>



</div>


</nav>





<div className="container mt-4">

<Outlet/>

</div>




</div>

)

}


export default UserLayout;