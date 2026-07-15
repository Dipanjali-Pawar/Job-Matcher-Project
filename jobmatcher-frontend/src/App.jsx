import { BrowserRouter, Routes, Route } from "react-router-dom";


import GuestLayout from "./layouts/GuestLayout";
import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import ProtectedRoute from "./components/ProtectedRoute";


import Home from "./pages/Guest/Home";
import Login from "./pages/Guest/Login";
import Register from "./pages/Guest/Register";
import About from "./pages/Guest/About";


import UserHome from "./pages/User/UserHome";
import ResumeUpload from "./pages/User/ResumeUpload";
import AllJobs from "./pages/User/AllJobs";
import MatchingJobs from "./pages/User/MatchingJobs";
import Profile from "./pages/User/Profile";
import EditProfile from "./pages/User/EditProfile";
import MyApplications from "./pages/User/MyApplications";


import Dashboard from "./pages/Admin/Dashboard";
import ManageJobs from "./pages/Admin/ManageJobs";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageApplications from "./pages/Admin/ManageApplications";
import UserProfile from "./pages/Admin/UserProfile";



function App(){

return(

<BrowserRouter>

<Routes>


{/* Guest Routes */}

<Route path="/" element={<GuestLayout/>}>

<Route index element={<Home/>}/>

<Route path="login" element={<Login/>}/>

<Route path="register" element={<Register/>}/>

<Route path="about" element={<About/>}/>

</Route>




{/* User Routes */}

<Route

path="/user"

element={

<ProtectedRoute role="job_seeker">

<UserLayout/>

</ProtectedRoute>

}

>


<Route path="home" element={<UserHome/>}/>

<Route path="upload-resume" element={<ResumeUpload/>}/>

<Route path="jobs" element={<AllJobs/>}/>

<Route path="matching-jobs" element={<MatchingJobs/>}/>

<Route path="profile" element={<Profile/>}/>

<Route path="edit-profile" element={<EditProfile/>}/>

<Route path="/user/my-applications" element={<MyApplications />}/>



</Route>





{/* Admin Routes */}


<Route

path="/admin"

element={

<ProtectedRoute role="admin">

<AdminLayout/>

</ProtectedRoute>

}

>


<Route path="dashboard" element={<Dashboard/>}/>

<Route path="manage-jobs" element={<ManageJobs/>}/>

<Route path="manage-users" element={<ManageUsers/>}/>

<Route path="manage-applications" element={<ManageApplications/>}/>
<Route 
path="profile/:id" 
element={<UserProfile/>}
/>


</Route>



</Routes>


</BrowserRouter>

)

}


export default App;