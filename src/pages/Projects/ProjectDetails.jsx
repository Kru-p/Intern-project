import {
  FaTasks,
  FaClipboardList,
  FaCheckCircle,
  FaCalendarAlt,
  FaClock,
  FaExclamationCircle,
  FaBuilding,
} from "react-icons/fa";
import { LuCircleFadingPlus } from "react-icons/lu";
import { AiOutlineDelete } from "react-icons/ai";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import projects from "../../data/projects";

const ProjectDetails = () => {
  const { id } = useParams();
  const projectId = Number(id);
  const project = projects.find((p) => p.id === projectId);

  const [isOffcanvasOpen, setIsOffcanvasOpen] = useState(false);

  // Dummy user list
  const [users, setUsers] = useState([
    { id: 1, name: "Yogesh Kothiya", role: "Project Admin" },
    { id: 2, name: "Rohit Kanani", role: "Project Admin" },
    { id: 3, name: "Akshil Sutariya", role: "Project Manager" },
    { id: 4, name: "Nilam Chauhan", role: "Developer" },
  ]);

  const [selectedUser, setSelectedUser] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  // Prevent scroll when offcanvas is open
  useEffect(() => {
    document.body.style.overflow = isOffcanvasOpen ? "hidden" : "auto";
  }, [isOffcanvasOpen]);

  // Close with ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOffcanvasOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Handle delete
  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // Handle add
  const handleAssign = (e) => {
    e.preventDefault();
    if (selectedUser && selectedRole) {
      setUsers([
        ...users,
        { id: Date.now(), name: selectedUser, role: selectedRole },
      ]);
      setSelectedUser("");
      setSelectedRole("");
    }
  };

  if (!project) {
    return (
      <div className="p-6 text-center text-gray-600">Project not found</div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br  from-blue-50 via-sky-50 to-blue-50 p-4 relative">
      {/* Top-right Add User button */}
      <div className="flex justify-end  mb-4">
        <button
          onClick={() => setIsOffcanvasOpen(true)}
          className="flex items-center gap-1 border-2 px-2 py-1 text-sky-600   border-sky-400 rounded-lg hover:bg-sky-100 text-sm sm:text-base"
        >
          <LuCircleFadingPlus className="text-xl" />
          <span className="text-lg font-medium">Assign User</span>
        </button>
      </div>


      {/*  Offcanvas */}
      {isOffcanvasOpen && (
        <>
          <div
            className="fixed inset-0 bg-slate-900/50 z-40"
            onClick={() => setIsOffcanvasOpen(false)}
            aria-hidden="true"
          />
  
          <div
            className={`fixed top-0 right-0 h-full 
        w-full sm:w-3/4 md:w-2/3 lg:w-[35rem] xl:w-[50rem] 
        bg-white/95 shadow-xl z-50
        transform transition-transform duration-300 ease-in-out
        ${isOffcanvasOpen ? "translate-x-0" : "translate-x-full"}`}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b">
              <h1 className="text-lg font-semibold">Assign User</h1>
              <button
                onClick={() => setIsOffcanvasOpen(false)}
                className="text-gray-600 hover:text-gray-900 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-4">
              {/* Form */}
              <form
                onSubmit={handleAssign}
                className="flex flex-col sm:flex-row gap-2 mb-4"
              >
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
                >
                  <option value="">Select User</option>
                  <option>Yogesh Kothiya</option>
                  <option>Rohit Kanani</option>
                  <option>Akshil Sutariya</option>
                  <option>Akshil Sutariya</option>
                  <option>Nilam Chauhan</option>
                </select>

                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
                >
                  <option value="">Select Role</option>
                  <option value="Project Admin">Project Admin</option>
                  <option value="Project Manager">Project Manager</option>
                  <option value="Developer">Developer</option>
                </select>

                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Assign
                </button>
              </form>

              {/* Users Table */}
              <div className="overflow-x-auto">
                <table className="w-full border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-sky-200 text-left text-sm">
                      <th className="px-4 py-2">User</th>
                      <th className="px-4 py-2">Role</th>
                      <th className="px-4 py-2 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr
                        key={u.id}
                        className="border-t hover:bg-gray-50 text-sm"
                      >
                        <td className="px-4 py-2">{u.name}</td>
                        <td className="px-4 py-2">{u.role}</td>
                        <td className="px-4 py-2 text-center">
                          <button
                            onClick={() => handleDelete(u.id)}
                            className="text-black-500 text-2xl hover:text-red-700"
                          >
                            <AiOutlineDelete />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Project Header */}
      <div className="bg-gradient-to-r from-sky-600 to-sky-400 rounded-2xl shadow-lg p-6 flex justify-between items-center text-white mb-6">
        <div className="flex items-center gap-4">
          <div className="bg-white p-3 rounded-xl">
            <FaBuilding className="text-sky-600 text-2xl" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{project.name}</h2>
            <p className="text-sm text-sky-100">{project.company}</p>
          </div>
        </div>
        <div className="bg-white/20 border border-white/30 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1">
          <span className="w-2 h-2 bg-white rounded-full"></span>
          {project.status}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
        <StatCard
          icon={<FaTasks />}
          label="Total Tasks"
          value={`${project.totalTasks} [${project.timeLogged}]`}
          color="purple"
        />
        <StatCard
          icon={<FaClipboardList />}
          label="Backlog Tasks"
          value={project.backlogTasks}
          color="blue"
        />
        <StatCard
          icon={<FaClock />}
          label="In Progress"
          value={project.inProgress}
          color="orange"
        />
        <StatCard
          icon={<FaExclamationCircle />}
          label="Overdue"
          value={project.overdue}
          color="red"
        />
        <StatCard
          icon={<FaCalendarAlt />}
          label="Due Today"
          value={project.dueToday}
          color="green"
        />
        <StatCard
          icon={<FaCheckCircle />}
          label="Completed"
          value={project.completed}
          color="teal"
        />
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color }) => {
  const colors = {
    purple: { bg: "bg-purple-100 text-purple-700", line: "bg-purple-500" },
    blue: { bg: "bg-blue-100 text-blue-700", line: "bg-blue-500" },
    orange: { bg: "bg-orange-100 text-orange-700", line: "bg-orange-500" },
    red: { bg: "bg-red-100 text-red-700", line: "bg-red-500" },
    green: { bg: "bg-green-100 text-green-700", line: "bg-green-500" },
    teal: { bg: "bg-teal-100 text-teal-700", line: "bg-teal-500" },
  };

  return (
    <div className="bg-white shadow rounded-lg p-4 flex flex-col justify-between h-full hover:scale-105 transition-transform duration-200 ease-in-out">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-full text-xl ${colors[color].bg}`}>
          {icon}
        </div>
        <div>
          <div className="text-sm text-gray-500">{label}</div>
          <div className="text-lg font-bold">{value}</div>
        </div>
      </div>
      <div className="mt-4 h-1 w-full bg-gray-200 rounded-full relative">
        <div
          className={`absolute top-0 left-0 h-1 rounded-full ${colors[color].line}`}
          style={{ width: "15%" }}
        />
      </div>
    </div>
  );
};

export default ProjectDetails;
