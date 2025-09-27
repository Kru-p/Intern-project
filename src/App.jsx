import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import UserList from "/src/pages/Users/UserList.jsx";
import RoleList from "./pages/Roles/RoleList";
import Layout from "./components/Layout"; 
import ProjectList from "./pages/Projects/ProjectList";
import ProjectDetails from "./pages/Projects/ProjectDetails"; 
import TaskList from "./components/Tasklist";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* Routes with shared layout */}
      <Route path="/" element={<Layout />}>
        {/* Other routes inside the layout */}
        <Route path="users" element={<UserList />} />
        <Route path="roles/rolelist" element={<RoleList />} />
        <Route path="Projects/ProjectList" element={<ProjectList />} />
        <Route
          path="projects/projectsdetails/:id"
          element={<ProjectDetails />}
        />
        
        {/* Tasklist page */}
        <Route path="Projects/TaskList" element={<TaskList />} /> {/* Updated to match the sidebar link */}
      </Route>
    </Routes>
  );
}

export default App;

