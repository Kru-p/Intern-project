import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUsersLine } from "react-icons/fa6";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdCancel, MdFilterList } from "react-icons/md";
import { FiDownloadCloud, FiEdit3 } from "react-icons/fi";
import { IoMdAddCircleOutline } from "react-icons/io";
import { GoShieldLock } from "react-icons/go";
import { IoSaveOutline } from "react-icons/io5";
// Default users data
const defaultUsers = [
  {
    id: 1,
    name: "Akshil Sutariya",
    empCode: "EMP0003",
    jobRole: "Team Lead",
    email: "akshil.sutariya@y...",
    mobile: "8238262599",
    reportingManager: "Yogesh Kothiya",
  },
  {
    id: 2,
    name: "Hitam Chaturan",
    empCode: "EMP0004",
    jobRole: "Developer",
    email: "hitam.chaturan@y...",
    mobile: "9904705211",
    reportingManager: "Yogesh Kothiya",
  },
  {
    id: 3,
    name: "Harsh Patel",
    empCode: "EMP0005",
    jobRole: "Developer",
    email: "harshpatel2107@...",
    mobile: "726999811",
    reportingManager: "Akshil Sutariya",
  },
  {
    id: 4,
    name: "Chandresh Kathiriya",
    empCode: "EMP0006",
    jobRole: "Developer",
    email: "kathiriyachandresh...",
    mobile: "7683312256",
    reportingManager: "Rohit kanani",
  },
  {
    id: 5,
    name: "Yogesh Kothiya",
    empCode: "EMP0001",
    jobRole: "Company Admin",
    email: "kothiyayogesh11@...",
    mobile: "7567407683",
    reportingManager: "",
  },
  {
    id: 6,
    name: "Rohit kanani",
    empCode: "EMP0002",
    jobRole: "Company Admin",
    email: "rkanani239@gmail...",
    mobile: "9579271452",
    reportingManager: "",
  },
  {
    id: 7,
    name: "Rutubhai Amin",
    empCode: "EMP0007",
    jobRole: "Client",
    email: "rutu.amin@gmail...",
    mobile: "9634324247",
    reportingManager: "Yogesh Kothiya",
  },
];

function OffCanvas({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end" onClick={onClose}>
      {/* Blurred backdrop */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Panel */}
      <div
        className="relative bg-white w-full sm:w-3/4 md:w-2/3 lg:w-[45rem] xl:w-[55rem] h-full shadow-xl transform transition-transform duration-300 ease-in-out p-6 overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // Prevent backdrop close
      >
        <button
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
          onClick={onClose}
          aria-label="Close off-canvas"
        >
          <MdCancel size={23} />
        </button>
        {children}
      </div>
    </div>
  );
}

// User Form (updated with more fields like screenshot)
function UserForm({ user, onSave, onCancel }) {
  const [formData, setFormData] = useState(
    user || {
      name: "",
      email: "",
      password: "",
      dob: "",
      mobile: "",
      gender: "",
      empCode: "",
      jobRole: "",
      reportingManager: "",
      companyLocation: "",
      doj: "",
      designation: "",
      weekoff: "",
    }
  );

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.empCode.trim()) {
      alert("Name and EmpCode are required");
      return;
    }
    onSave(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 transition-all duration-1000   text-gray-700"
    >
      {/* Left side */}
      <div>
        <label className="block mb-1 font-semibold">Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Emp Code</label>
        <input
          type="text"
          name="empCode"
          value={formData.empCode}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
          required
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Job Role</label>
        <input
          type="text"
          name="jobRole"
          value={formData.jobRole}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      {/* <div>
        <label className="block mb-1 font-semibold">Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div> */}

      <div>
        <label className="block mb-1 font-semibold">Mobile Number</label>
        <input
          type="text"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      {/* <div>
        <label className="block mb-1 font-semibold">Gender</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div> */}

      <div>
        <label className="block mb-1 font-semibold">Reporting Manager</label>
        <input
          type="text"
          name="reportingManager"
          value={formData.reportingManager}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      {/* <div>
        <label className="block mb-1 font-semibold">Company Location</label>
        <input
          type="text"
          name="companyLocation"
          value={formData.companyLocation}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Date of Joining</label>
        <input
          type="date"
          name="doj"
          value={formData.doj}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Designation</label>
        <input
          type="text"
          name="designation"
          value={formData.designation}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Weekoff</label>
        <input
          type="text"
          name="weekoff"
          value={formData.weekoff}
          onChange={handleChange}
          className="w-full border rounded px-3 py-2"
        />
      </div> */}

      {/* Actions */}
      <div className="col-span-full flex justify-end gap-3 mt-4">
        <button
          type="button"
          className="px-4 py-2 border border-red-400 rounded  hover:bg-gray-100 flex items-center gap-1"
          onClick={onCancel}
        >
          <span className="flex items-center gap-1 text-lg text-red-500">
            <MdCancel /> Cancel
          </span>
        </button>
        <button
          type="submit"
          className="px-4 py-2 border border-sky-900 text-sky-950 rounded hover:bg-gray-300"
        >
          <span className="flex items-center gap-1 text-lg text-sky-900">
            <IoSaveOutline /> Save
          </span>
        </button>
      </div>
    </form>
  );
}

// Main UserTable Component
function UserTable() {
  const [users, setUsers] = useState(defaultUsers);
  const [filteredUsers, setFilteredUsers] = useState(defaultUsers);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [showAddEditCanvas, setShowAddEditCanvas] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [deletingUser, setDeletingUser] = useState(null);

  useEffect(() => {
    const filtered = users.filter(
      (u) =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.jobRole.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
    setPage(1);
  }, [searchTerm, users]);

  const totalPages = Math.ceil(filteredUsers.length / pageSize);
  const displayedUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const handleAdd = () => {
    setEditingUser(null);
    setShowAddEditCanvas(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowAddEditCanvas(true);
  };

  const handleSave = (userData) => {
    if (editingUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUser.id ? { ...userData, id: editingUser.id } : u
        )
      );
    } else {
      const newUser = { ...userData, id: Date.now() };
      setUsers((prev) => [newUser, ...prev]);
    }
    setShowAddEditCanvas(false);
  };

  const confirmDelete = (user) => {
    setDeletingUser(user);
  };

  const handleDelete = () => {
    if (deletingUser) {
      setUsers((prev) => prev.filter((u) => u.id !== deletingUser.id));
      setDeletingUser(null);
    }
  };

  return (
    <div className="flex-1 px-2 sm:px-4 md:px-6 py-4 sm:py-6 bg-white w-full ">
      {/* Header */}
      <div className="flex sm:flex-row justify-between gap-3 sm:items-center mb-4">
        <h2 className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-gray-800">
          <FaUsersLine /> Users
        </h2>

        <div className="flex flex-wrap gap-2">
          <button
            className="flex items-center gap-1 border-2 px-2 py-1 text-sky-700 border-sky-500 rounded-lg hover:bg-sky-100 text-sm sm:text-base"
            onClick={handleAdd}
          >
            <span className="text-2xl">
              <IoMdAddCircleOutline />
            </span>
            <span>New User</span>
          </button>

          <button
            className="flex items-center gap-1 px-2 py-1 border-2 border-sky-500 text-sky-700 rounded-lg hover:bg-blue-50 text-sm sm:text-base"
            onClick={() => alert("Filters feature not implemented yet")}
          >
            <span className="text-2xl">
              <MdFilterList />
            </span>
            Filters
          </button>
          <button
            className="flex items-center gap-1 px-2 py-1 border-2 border-sky-500 text-sky-700 rounded-lg hover:bg-blue-50 text-sm sm:text-base"
            onClick={() => alert("Export feature not implemented yet")}
          >
            <span className="text-2xl">
              <FiDownloadCloud />
            </span>
            Export
          </button>
          <button
            className="flex items-center gap-1 px-2 py-1 border-2 border-sky-500 text-sky-700 rounded-lg hover:bg-blue-50 text-sm sm:text-base"
            onClick={() => navigate("/Roles/RoleList")}
          >
            <span className="text-2xl">
              <GoShieldLock />
            </span>
            Manage Access
          </button>
        </div>
      </div>

      <div className="mb-4 w-full max-w-xs sm:max-w-md">
        <input
          type="text"
          placeholder="Search by Name or Job Role"
          className="border border-gray-300 rounded px-3 py-2 w-full text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-sky-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* User Table */}
      <div className="overflow-x-auto  rounded-xl border border-sky-50">
        <table className="min-w-full text-sm sm:text-base text-gray-700">
          <thead
            className="bg-[#c1dde9]
 border-b h-14"
          >
            <tr>
              {[
                "#",
                "Name",
                "EmpCode",
                "Job Role",
                "Email",
                "Mobile",
                "Reporting Manager",
                "Action",
              ].map((head, i) => (
                <th
                  key={i}
                  className="px-3 py-2 border-r border-gray-300 text-left whitespace-nowrap"
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayedUsers.map((user, idx) => (
              <tr
                key={user.id}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-100"}
              >
                <td className="px-3 py-2">{(page - 1) * pageSize + idx + 1}</td>
                <td className="px-3 py-2">{user.name}</td>
                <td className="px-3 py-2">{user.empCode}</td>
                <td className="px-3 py-2">{user.jobRole}</td>
                <td className="px-3 py-2">{user.email}</td>
                <td className="px-3 py-2">{user.mobile}</td>
                <td className="px-3 py-2">{user.reportingManager}</td>
                <td className="px-3 py-2 flex gap-2">
                  <button
                    className="text-blue-600 hover:text-blue-800"
                    onClick={() => handleEdit(user)}
                  >
                    <span className="text-xl">
                      <FiEdit3 />
                    </span>
                  </button>
                  <button
                    className="text-red-600 hover:text-red-800"
                    onClick={() => confirmDelete(user)}
                  >
                    <span className="text-xl">
                      <RiDeleteBin6Line />
                    </span>
                  </button>
                </td>
              </tr>
            ))}
            {displayedUsers.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center py-6 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4 max-w-full">
        <button
          className={`px-3 py-1 text-sm sm:text-base rounded border ${
            page <= 1
              ? "border-gray-300 text-gray-400"
              : "border-sky-600 text-sky-600 hover:bg-sky-50"
          }`}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
        >
          Previous
        </button>
        <span className="text-sm sm:text-base">
          Page {page} / {totalPages || 1}
        </span>
        <button
          className={`px-3 py-1 text-sm sm:text-base rounded border ${
            page >= totalPages
              ? "border-gray-300 text-gray-400"
              : "border-sky-600 text-sky-600 hover:bg-sky-50"
          }`}
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>

      {/* Off-Canvas for Add/Edit */}
      {showAddEditCanvas && (
        <OffCanvas onClose={() => setShowAddEditCanvas(false)}>
          <h3 className="text-lg font-semibold mb-4">
            {editingUser ? "Edit User" : "Add New User"}
          </h3>
          <UserForm
            user={editingUser}
            onSave={handleSave}
            onCancel={() => setShowAddEditCanvas(false)}
          />
        </OffCanvas>
      )}

      {/* Delete Confirmation Modal */}
      {deletingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 ">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full text-center">
            <p className="mb-4 text-gray-700">
              Are you sure you want to delete
              <strong className="text-red-600">{deletingUser.name}</strong>?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 border border-gray-400 rounded hover:bg-gray-100"
                onClick={() => setDeletingUser(null)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <div className="flex flex-col h-screen flex-1 overflow-hidden">
      <UserTable />
    </div>
  );
}
