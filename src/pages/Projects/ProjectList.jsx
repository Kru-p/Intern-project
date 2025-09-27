import React, { useState } from "react";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { FiEdit2, FiDownloadCloud } from "react-icons/fi";
import { IoMdAddCircleOutline } from "react-icons/io";
import { MdFilterList } from "react-icons/md";
import { FaRegListAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";

const initialProjects = [
  { id: 1, name: "Docunto", progress: "In-Progress", status: "Active" },
  { id: 2, name: "Unati", progress: "In-Progress", status: "Active" },
  { id: 3, name: "Wattnomics", progress: "In-Progress", status: "Active" },
  { id: 4, name: "DMRV RenewCred", progress: "In-Progress", status: "Active" },
  { id: 5, name: "Laundry System", progress: "Pending", status: "Active" },

  {
    id: 6,
    name: "MJ Kubera Exports",
    progress: "In-Progress",
    status: "Active",
  },
];

const ProjectList = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editedProject, setEditedProject] = useState({});
  const [projectToDelete, setProjectToDelete] = useState(null);
  const navigate = useNavigate();

  const openEditModal = (project) => {
    setEditedProject(project);
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setEditedProject({});
    setIsEditModalOpen(false);
  };

  const handleEditChange = (e) => {
    setEditedProject({ ...editedProject, [e.target.name]: e.target.value });
  };

  const saveEditedProject = () => {
    setProjects((prev) =>
      prev.map((p) => (p.id === editedProject.id ? editedProject : p))
    );
    closeEditModal();
  };

  const openDeleteModal = (project) => {
    setProjectToDelete(project);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setProjectToDelete(null);
    setIsDeleteModalOpen(false);
  };

  const confirmDelete = () => {
    setProjects((prev) => prev.filter((p) => p.id !== projectToDelete.id));
    closeDeleteModal();
  };

  return (
    <div className="bg-gray-50 min-h-screen font-sans p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <span className="flex justify-items-center">
            <FaRegListAlt />
          </span>
          Project List
        </h2>
        <div className="flex flex-wrap gap-2">
          <button
            className="flex items-center gap-1 border-2 px-2 py-1 text-sky-700   border-sky-500 rounded-lg hover:bg-sky-100 text-sm sm:text-base"
            onClick={openEditModal}
          >
            <span className="text-2xl">
              <IoMdAddCircleOutline />
            </span>

            <span>Projects</span>
          </button>

          <button
            className="flex items-center gap-1 px-2 py-1 border-2 border-sky-500 text-sky-700 rounded-lg hover:bg-blue-50 text-sm sm:text-base"
            onClick={() => alert("Export feature not implemented")}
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
        </div>
      </div>
      <table className="min-w-full bg-white border border-gray-200 shadow-sm rounded-lg overflow-hidden">
        <thead className="bg-sky-200 text-sky-800">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-semibold border-b">
              #
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold border-b">
              Project
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold border-b">
              Progress
            </th>
            <th className="px-4 py-3 text-left text-sm font-semibold border-b">
              Status
            </th>
            <th className="px-4 py-3 text-center text-sm font-semibold border-b">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {projects.map((project, index) => (
            <tr key={project.id} className="hover:bg-sky-100 transition">
              <td className="px-4 py-3 border-b text-gray-700">{index + 1}</td>

              {/* ✅ Only navigate when clicking the project name */}
              <td
                className="px-4 py-3 border-b font-medium text-sky-700 cursor-pointer"
                onClick={() =>
                  navigate(`/projects/projectsdetails/${project.id}`)
                }
              >
                {project.name}
              </td>

              <td className="px-4 py-3 border-b">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    project.progress === "Completed"
                      ? "bg-green-100 text-green-700"
                      : project.progress === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {project.progress}
                </span>
              </td>

              <td className="px-4 py-3 border-b">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    project.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {project.status}
                </span>
              </td>

              <td className="px-4 py-3 border-b text-center space-x-2">
                <button
                  onClick={() => openEditModal(project)}
                  className="text-blue-600 hover:text-blue-800 transition"
                >
                  <span className="text-xl">
                    <FiEdit2 />
                  </span>
                </button>
                <button
                  onClick={() => openDeleteModal(project)}
                  className="text-red-600 hover:text-red-800 transition"
                >
                  <span className="text-xl">
                    <RiDeleteBin6Line />
                  </span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ===== EDIT MODAL ===== */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-stone-500 bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-96 p-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Edit Project</h3>

            <label className="block mb-3">
              Project Name:
              <input
                type="text"
                name="name"
                value={editedProject.name}
                onChange={handleEditChange}
                className="w-full mt-1 border px-3 py-1 rounded"
              />
            </label>

            <label className="block mb-3">
              Progress:
              <select
                name="progress"
                value={editedProject.progress}
                onChange={handleEditChange}
                className="w-full mt-1 border px-3 py-1 rounded"
              >
                <option>In-Progress</option>
                <option>Pending</option>
                <option>Completed</option>
              </select>
            </label>

            <label className="block mb-4">
              Status:
              <select
                name="status"
                value={editedProject.status}
                onChange={handleEditChange}
                className="w-full mt-1 border px-3 py-1 rounded"
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </label>

            <div className="flex justify-end gap-2">
              <button
                onClick={closeEditModal}
                className="px-4 py-1 bg-gray-300 hover:bg-gray-400 rounded"
              >
                Cancel
              </button>
              <button
                onClick={saveEditedProject}
                className="px-4 py-1 bg-blue-500 text-white hover:bg-blue-600 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== DELETE MODAL ===== */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-slate-900 bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-80 p-6 shadow-lg">
            <h3 className="text-lg font-semibold mb-4 text-red-600">
              Delete Project
            </h3>
            <p className="mb-6">
              Are you sure you want to delete{" "}
              <strong>{projectToDelete?.name}</strong>?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-1 bg-gray-300 hover:bg-gray-400 rounded"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-1 bg-red-500 text-white hover:bg-red-600 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectList;
