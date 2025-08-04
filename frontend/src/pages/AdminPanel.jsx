import { useState, useEffect } from "react";
import {
  fetchAllUsers,
  updateUserRole,
  deleteUser,
  fetchCourses,
  createCourse,
  assignInstructorToCourse,
  deleteCourse,
} from "../api/api";
import { useAuth } from "../auth/authContext";

function AdminPanel() {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [activeTab, setActiveTab] = useState("users");

  const [showCreateCourse, setShowCreateCourse] = useState(false);
  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    category: "",
    instructorId: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userData, courseData] = await Promise.all([
        fetchAllUsers(),
        fetchCourses(),
      ]);
      setUsers(userData);
      setCourses(courseData);
      setError("");
    } catch (err) {
      setError("Failed to load data");
      console.error(err);
    } finally {
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await updateUserRole(userId, newRole);
      setUsers(
        users.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );
      setSuccessMessage(`User role updated to ${newRole}`);
      setEditingUser(null);
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError("Failed to update user role");
      console.error(err);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await deleteUser(userId);
        setUsers(users.filter((u) => u.id !== userId));
        setSuccessMessage("User deleted successfully");
        setTimeout(() => setSuccessMessage(""), 3000);
      } catch (err) {
        setError("Failed to delete user");
        console.error(err);
      }
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const newCourse = await createCourse({
        title: courseForm.title,
        description: courseForm.description,
        category: courseForm.category,
        instructorId: courseForm.instructorId || null,
      });

      setCourses([...courses, newCourse]);
      setSuccessMessage("Course created successfully");
      setCourseForm({
        title: "",
        description: "",
        category: "",
        instructorId: "",
      });
      setShowCreateCourse(false);
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError("Failed to create course");
      console.error(err);
    }
  };

  const handleAssignInstructor = async (courseId, instructorId) => {
    try {
      await assignInstructorToCourse(courseId, instructorId);
      const updatedCourses = courses.map((course) =>
        course.id === courseId
          ? {
              ...course,
              instructorId: instructorId,
              instructorName: users.find((u) => u.id === parseInt(instructorId))
                ?.name,
            }
          : course
      );
      setCourses(updatedCourses);
      setSuccessMessage("Instructor assigned successfully");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError("Failed to assign instructor");
      console.error(err);
    }
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await deleteCourse(courseId);
        setCourses(courses.filter((c) => c.id !== courseId));
        setSuccessMessage("Course deleted successfully");
        setTimeout(() => setSuccessMessage(""), 3000);
      } catch (err) {
        setError("Failed to delete course");
        console.error(err);
      }
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "ADMIN":
        return "bg-red-500/20 text-red-300 border-red-500/30";
      case "INSTRUCTOR":
        return "bg-blue-500/20 text-blue-300 border-blue-500/30";
      case "USER":
        return "bg-green-500/20 text-green-300 border-green-500/30";
      default:
        return "bg-gray-500/20 text-gray-300 border-gray-500/30";
    }
  };

  const instructors = users.filter((u) => u.role === "INSTRUCTOR");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Panel</h1>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-300">
            {successMessage}
          </div>
        )}

        <div className="mb-6">
          <div className="flex space-x-1 bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setActiveTab("users")}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === "users"
                  ? "bg-purple-600 text-white shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              User Management
            </button>
            <button
              onClick={() => setActiveTab("courses")}
              className={`px-4 py-2 rounded-md font-medium transition-all ${
                activeTab === "courses"
                  ? "bg-purple-600 text-white shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              Course Management
            </button>
          </div>
        </div>

        {activeTab === "users" && (
          <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden">
            <div className="p-6 border-b border-white/20">
              <h2 className="text-2xl font-semibold text-white">
                User Management
              </h2>
              <p className="text-gray-300 mt-1">
                Manage user roles and permissions
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 uppercase tracking-wider">
                      Current Role
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-gray-300 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {users.map((userData) => (
                    <tr
                      key={userData.id}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-medium text-sm">
                              {userData.name?.charAt(0)?.toUpperCase() || "U"}
                            </span>
                          </div>
                          <div className="ml-4">
                            <div className="text-white font-medium">
                              {userData.name}
                            </div>
                            <div className="text-gray-400 text-sm">
                              ID: {userData.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-300">
                        {userData.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-medium border ${getRoleColor(
                            userData.role
                          )}`}
                        >
                          {userData.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <div className="flex items-center space-x-3">
                          {editingUser === userData.id ? (
                            <div className="flex items-center space-x-2">
                              <select
                                className="bg-slate-800 border border-gray-600 rounded px-3 py-1 text-white text-sm"
                                defaultValue={userData.role}
                                onChange={(e) =>
                                  handleRoleChange(userData.id, e.target.value)
                                }
                              >
                                <option value="USER">User</option>
                                <option value="INSTRUCTOR">Instructor</option>
                                <option value="ADMIN">Admin</option>
                              </select>
                              <button
                                onClick={() => setEditingUser(null)}
                                className="text-gray-400 hover:text-white transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <>
                              <button
                                onClick={() => setEditingUser(userData.id)}
                                className="text-blue-400 hover:text-blue-300 transition-colors font-medium"
                              >
                                Edit Role
                              </button>
                              {userData.id !== user?.id && (
                                <button
                                  onClick={() => handleDeleteUser(userData.id)}
                                  className="text-red-400 hover:text-red-300 transition-colors font-medium"
                                >
                                  Delete
                                </button>
                              )}
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {users.length === 0 && (
              <div className="p-8 text-center text-gray-400">
                No users found.
              </div>
            )}
          </div>
        )}

        {activeTab === "courses" && (
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-semibold text-white">
                  Course Management
                </h2>
                <button
                  onClick={() => setShowCreateCourse(!showCreateCourse)}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  {showCreateCourse ? "Cancel" : "Create New Course"}
                </button>
              </div>

              {showCreateCourse && (
                <form
                  onSubmit={handleCreateCourse}
                  className="bg-white/5 rounded-lg p-6 mb-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        Course Title
                      </label>
                      <input
                        type="text"
                        required
                        value={courseForm.title}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            title: e.target.value,
                          })
                        }
                        className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                        placeholder="Enter course title"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">
                        Category
                      </label>
                      <input
                        type="text"
                        value={courseForm.category}
                        onChange={(e) =>
                          setCourseForm({
                            ...courseForm,
                            category: e.target.value,
                          })
                        }
                        className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                        placeholder="Enter course category"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Description
                    </label>
                    <textarea
                      required
                      value={courseForm.description}
                      onChange={(e) =>
                        setCourseForm({
                          ...courseForm,
                          description: e.target.value,
                        })
                      }
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white h-24"
                      placeholder="Enter course description"
                    />
                  </div>
                  <div className="mt-4">
                    <label className="block text-gray-300 text-sm font-medium mb-2">
                      Assign Instructor (Optional)
                    </label>
                    <select
                      value={courseForm.instructorId}
                      onChange={(e) =>
                        setCourseForm({
                          ...courseForm,
                          instructorId: e.target.value,
                        })
                      }
                      className="w-full bg-slate-800 border border-gray-600 rounded-lg px-3 py-2 text-white"
                    >
                      <option value="">Select an instructor (optional)</option>
                      {instructors.map((instructor) => (
                        <option key={instructor.id} value={instructor.id}>
                          {instructor.name} ({instructor.email})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mt-6 flex space-x-3">
                    <button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors font-medium"
                    >
                      Create Course
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateCourse(false)}
                      className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg transition-colors font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {courses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white/5 rounded-lg p-4 border border-white/10"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-white mb-2">
                          {course.title}
                        </h3>
                        <p className="text-gray-300 text-sm mb-3">
                          {course.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm">
                          {course.category && (
                            <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                              {course.category}
                            </span>
                          )}
                          <span className="text-gray-400">
                            Instructor:{" "}
                            {course.instructorName || "Not assigned"}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <select
                          value={course.instructorId || ""}
                          onChange={(e) =>
                            handleAssignInstructor(course.id, e.target.value)
                          }
                          className="bg-slate-800 border border-gray-600 rounded px-3 py-1 text-white text-sm"
                        >
                          <option value="">Assign Instructor</option>
                          {instructors.map((instructor) => (
                            <option key={instructor.id} value={instructor.id}>
                              {instructor.name}
                            </option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleDeleteCourse(course.id)}
                          className="text-red-400 hover:text-red-300 transition-colors font-medium text-sm"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {courses.length === 0 && (
                  <div className="text-center py-8 text-gray-400">
                    No courses found. Create your first course!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
