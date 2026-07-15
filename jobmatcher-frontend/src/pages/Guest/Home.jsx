import { Link } from "react-router-dom";


function Home(){

return(

<div>


<section className="bg-light p-5 text-center">

<h1 className="display-4">
Find Your Dream Job
</h1>


<p className="lead">

AI powered job matching platform
for job seekers

</p>


<Link 
to="/register"
className="btn btn-primary btn-lg"
>

Get Started

</Link>


</section>



<div className="container mt-5">


<div className="row">


<div className="col-md-4">

<div className="card p-3 shadow">

<h3>
Resume Upload
</h3>

<p>
Upload your resume and find suitable jobs.
</p>

</div>

</div>



<div className="col-md-4">

<div className="card p-3 shadow">

<h3>
Smart Matching
</h3>

<p>
Get jobs according to your skills.
</p>

</div>

</div>



<div className="col-md-4">

<div className="card p-3 shadow">

<h3>
Career Growth
</h3>

<p>
Find better opportunities easily.
</p>

</div>

</div>


</div>


</div>


</div>

)

}


export default Home;