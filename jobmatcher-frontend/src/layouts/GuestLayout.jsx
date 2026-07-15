import {Link, Outlet} from "react-router-dom";


function GuestLayout(){

return(

<div>

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">

<div className="container">


<Link className="navbar-brand" to="/">
Job Matcher
</Link>


<div>


<ul className="navbar-nav">


<li className="nav-item">
<Link className="nav-link" to="/">
Home
</Link>
</li>


<li className="nav-item">
<Link className="nav-link" to="/register">
Register
</Link>
</li>


<li className="nav-item">
<Link className="nav-link" to="/login">
Login
</Link>
</li>


<li className="nav-item">
<Link className="nav-link" to="/about">
About Us
</Link>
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


export default GuestLayout;