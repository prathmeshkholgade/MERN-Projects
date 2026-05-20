import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/userContext";
import axios from "../config/axios";
export default function Home() {
  const { user } = useContext(UserContext);
  const [isModalOpen, setModalOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [project, setProject] = useState("");
  const navigate = useNavigate();
  const createProject = (e) => {
    e.preventDefault();
    console.log({ projectName });
    axios
      .post("/create", { name: projectName })
      .then((res) => {
        console.log(res), setModalOpen(false);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  useEffect(() => {
    axios
      .get("/all")
      .then((res) => {
        console.log(res), setProject(res.data.projects);
      })
      .catch((Err) => {
        console.log(Err);
      });
  }, []);
  return (
    <div>
      <main className="p-4">
        <div className="projects flex gap-2">
          <button
            onClick={() => {
              setModalOpen(true);
            }}
            className="project p-4 border border-slate-300 rounded-md"
          >
            NewProject
            <i className="ri-link ml-2"></i>
          </button>
          {project &&
            project?.map((project) => (
              <div
                onClick={() => {
                  navigate("/project", { state: { project } });
                }}
                className="project flex flex-col gap-2 p-4 cursor-pointer  border border-slate-300 rounded-md min-w-48 hover:bg-slate-300"
                key={project._id}
              >
                <h2 className="font-semibold"> {project.name}</h2>
                <div className="flex gap-2">
                  <p className="text-sm">
                    {" "}
                    <i className="ri-user-line"></i> Collborators
                  </p>
                  {project.users.length}
                </div>
              </div>
            ))}
        </div>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-gray-800 bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-lg w-96 p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Enter Project Name
              </h2>
              <form onSubmit={(e) => createProject(e)}>
                <div className="mb-4">
                  <label
                    htmlFor="projectName"
                    className="block text-gray-700 font-medium mb-2"
                  >
                    Project Name
                  </label>
                  <input
                    type="text"
                    id="projectName"
                    name="projectName"
                    className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    placeholder="Enter your project name"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    required
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                    // onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
