import { useState } from "react";
import axios from "axios";


function ResumeUpload(){

const [file,setFile] = useState(null);


function handleFileChange(e){

setFile(e.target.files[0]);

}



async function handleUpload(){

if(!file){

alert("Please select resume file");

return;

}

const formData = new FormData();

formData.append("file", file);

const user = JSON.parse(
localStorage.getItem("user")
);


formData.append(
"user_id",
user.user_id
);

try{


const response = await axios.post(

"http://127.0.0.1:8000/upload-resume",

formData,

{

headers:{
"Content-Type":"multipart/form-data"
}

}

);


alert(response.data.message);


}

catch(error){

console.log(error);

alert("Upload Failed");

}


}



return(

<div className="container mt-5">


<div className="card shadow p-4">


<h2>
Upload Resume 📄
</h2>


<input 

type="file"

className="form-control"

onChange={handleFileChange}

/>


<button 

className="btn btn-primary mt-3"

onClick={handleUpload}

>

Upload

</button>


</div>


</div>

)

}


export default ResumeUpload;