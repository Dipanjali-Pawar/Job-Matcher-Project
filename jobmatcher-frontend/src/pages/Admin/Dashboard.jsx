import { useEffect, useState } from "react";


function Dashboard(){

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

<div className="text-center">


<h1>
Welcome {name} 👋
</h1>


<p>
Manage jobs and job seekers from here.
</p>


</div>

)

}


export default Dashboard;