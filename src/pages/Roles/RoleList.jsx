import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TbShieldPlus } from "react-icons/tb";
import { CiEdit } from "react-icons/ci";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function UserRolePage() {
  const [roles, setRoles] = useState([
    {
      id: 1,
      name: "Company Admin",
      permissions: getDefaultPermissions(),
    },
    {
      id: 2,
      name: "Team Lead",
      permissions: getDefaultPermissions([
        "Can Add User",
        "Can View Other Users",
      ]),
    },
    {
      id: 3,
      name: "Developer",
      permissions: getDefaultPermissions(["Can View Other Users"]),
    },
    {
      id: 4,
      name: "Manager",
      permissions: getDefaultPermissions(["Can Add User", "Can Update User"]),
    },
    {
      id: 5,
      name: "Client",
      permissions: getDefaultPermissions([]),
    },
  ]);

  const [expandedRoleId, setExpandedRoleId] = useState(null);
  const [newRoleName, setNewRoleName] = useState("");
  const [editModal, setEditModal] = useState(null); // { id, name }
  const [deleteModal, setDeleteModal] = useState(null); // { id, name }

  const navigate = useNavigate();

  function getDefaultPermissions(enabledList = []) {
    const permissions = [
      "Can Add User",
      "Can Update User",
      "Can Delete User",
      "Can Export User",
      "Can View Other Users",
      "Can View User Access",
      "Can Add User Roles",
    ];
    return permissions.map((perm, index) => ({
      id: index + 1,
      name: perm,
      enabled: enabledList.includes(perm),
    }));
  }

  const toggleExpand = (id) => {
    setExpandedRoleId((prev) => (prev === id ? null : id));
  };

  const togglePermission = (roleId, permId) => {
    setRoles((prevRoles) =>
      prevRoles.map((role) =>
        role.id === roleId
          ? {
              ...role,
              permissions: role.permissions.map((perm) =>
                perm.id === permId ? { ...perm, enabled: !perm.enabled } : perm
              ),
            }
          : role
      )
    );
  };

  const addRole = () => {
    if (!newRoleName.trim()) return;
    const newRole = {
      id: Date.now(),
      name: newRoleName.trim(),
      permissions: getDefaultPermissions([]),
    };
    setRoles([...roles, newRole]);
    setNewRoleName("");
  };

  const saveEditedRole = () => {
    if (!editModal.name.trim()) return;
    setRoles((prev) =>
      prev.map((role) =>
        role.id === editModal.id
          ? { ...role, name: editModal.name.trim() }
          : role
      )
    );
    setEditModal(null);
  };

  const confirmDeleteRole = () => {
    setRoles((prev) => prev.filter((r) => r.id !== deleteModal.id));
    setDeleteModal(null);
  };

  return (
    <div className="p-6 max-w-3xl bg-gray-100 mt-10 rounded-2xl  shadow-[0_-3px_9px_-1px_rgba(0.2,0.4,0,0.4)] mx-auto">
      <button
        onClick={() => navigate("/users")}
        className="mb-4 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
      >
        ← Back to Users
      </button>

      <h2 className="text-xl font-bold mb-4">Manage Access</h2>

      <div className="mb-4 flex space-x-2">
        <input
          type="text"
          placeholder="Enter new role name"
          value={newRoleName}
          onChange={(e) => setNewRoleName(e.target.value)}
          className="border border-gray-400 rounded px-3 py-2 flex-grow"
        />
        <button
          onClick={addRole}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Add Role
        </button>
      </div>

      {roles.map((role) => (
        <div
          key={role.id}
          className="mb-3 border border-blue-300 rounded overflow-hidden"
        >
          <div
            className="bg-[#c1dde9]
 px-4 py-3 flex justify-between items-center"
          >
            <div
              className="font-semibold cursor-pointer"
              onClick={() => toggleExpand(role.id)}
            >
              {role.name}
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setEditModal({ id: role.id, name: role.name })}
                className="text-blue-600 hover:underline"
              >
                <span className="text-3xl">
                  <CiEdit />
                </span>
              </button>
              <button
                onClick={() => setDeleteModal({ id: role.id, name: role.name })}
                className="text-red-600 hover:underline"
              >
                <span className="text-xl">
                  <RiDeleteBin6Line />
                </span>
              </button>
              <button onClick={() => toggleExpand(role.id)}>
                {expandedRoleId === role.id ? "▲" : "▼"}
              </button>
            </div>
          </div>

          {expandedRoleId === role.id && (
            <div className="bg-sky-100 px-6 py-4">
              <div className="font-bold mb-3">USER PERMISSIONS</div>
              {role.permissions.map((perm) => (
                <div
                  key={perm.id}
                  className="flex justify-between items-center mb-2"
                >
                  <span>{perm.name}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={perm.enabled}
                      onChange={() => togglePermission(role.id, perm.id)}
                    />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 relative">
                      <div
                        className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-200 ease-in-out ${
                          perm.enabled ? "translate-x-5" : "translate-x-0"
                        } absolute top-0.5 left-0.5`}
                      />
                    </div>
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      {/* Edit Modal */}
      {editModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Edit Role Name</h3>
            <input
              type="text"
              value={editModal.name}
              onChange={(e) =>
                setEditModal((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full border px-3 py-2 mb-4 rounded"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setEditModal(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={saveEditedRole}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {deleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Delete Role</h3>
            <p className="mb-4">
              Are you sure you want to delete{" "}
              <strong>{deleteModal.name}</strong>?
            </p>
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setDeleteModal(null)}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteRole}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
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
