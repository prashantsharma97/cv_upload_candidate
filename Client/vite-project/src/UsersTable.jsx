import React, { useEffect, useState } from "react";
import axios from "axios";

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [editRowId, setEditRowId] = useState(null);
  const [formData, setFormData] = useState({});

  // fetch users
  const getUsers = async () => {
    const res = await axios.get("http://localhost:5000/api/get-users");
    setUsers(res.data);
  };

  useEffect(() => {
    getUsers();
  }, []);

  // delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    await axios.delete(
      `http://localhost:5000/api/delete-user/${id}`
    );
    getUsers();
  };

  // edit click
  const handleEdit = (user) => {
    setEditRowId(user._id);
    setFormData(user);
  };

  // input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // update user
  const updateUser = async (id) => {
    await axios.put(
      `http://localhost:5000/api/edit-user/${id}`,
      formData
    );
    setEditRowId(null);
    getUsers();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Users Table
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
              <th className="border p-2">City</th>
              <th className="border p-2">PDF</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="text-center">

                {/* NAME */}
                <td className="border p-2">
                  {editRowId === user._id ? (
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="border px-2 py-1"
                    />
                  ) : (
                    user.name
                  )}
                </td>

                {/* EMAIL */}
                <td className="border p-2">
                  {editRowId === user._id ? (
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="border px-2 py-1"
                    />
                  ) : (
                    user.email
                  )}
                </td>

                {/* PHONE */}
                <td className="border p-2">
                  {editRowId === user._id ? (
                    <input
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleChange}
                      className="border px-2 py-1"
                    />
                  ) : (
                    user.phone_number
                  )}
                </td>

                {/* CITY */}
                <td className="border p-2">
                  {editRowId === user._id ? (
                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="border px-2 py-1"
                    />
                  ) : (
                    user.city
                  )}
                </td>

                {/* PDF */}
                <td className="border p-2">
                  <a
                    href={`http://localhost:5000/${user.pdf}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                </td>

                {/* ACTIONS */}
                <td className="border p-2 space-x-2">
                  {editRowId === user._id ? (
                    <>
                      <button
                        onClick={() => updateUser(user._id)}
                        className="bg-green-600 text-white px-3 py-1 rounded"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditRowId(null)}
                        className="bg-gray-500 text-white px-3 py-1 rounded"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEdit(user)}
                        className="bg-yellow-500 text-white px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteUser(user._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersTable;
