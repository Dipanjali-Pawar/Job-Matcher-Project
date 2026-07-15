import { Link, Outlet, useNavigate } from "react-router-dom";


function AdminLayout(){

const navigate = useNavigate();


function logout(){

localStorage.removeItem("user");

navigate("/login");

}


return(

<div>


<nav className="navbar navbar-expand-lg navbar-dark bg-dark">


<div className="container">


<Link 
className="navbar-brand"
to="/admin/dashboard"
>
Job Matcher Admin
</Link>



<button
className="navbar-toggler"
type="button"
data-bs-toggle="collapse"
data-bs-target="#adminNavbar"
>

<span className="navbar-toggler-icon"></span>

</button>



<div 
className="collapse navbar-collapse"
id="adminNavbar"
>


<ul className="navbar-nav ms-auto">


<li className="nav-item">

<Link 
className="nav-link"
to="/admin/dashboard"
>
Dashboard
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/admin/manage-jobs"
>
Manage Jobs
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/admin/manage-users"
>
Manage Job Seekers
</Link>

</li>



<li className="nav-item">

<Link 
className="nav-link"
to="/admin/manage-applications"
>
Manage Applications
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


export default AdminLayout;