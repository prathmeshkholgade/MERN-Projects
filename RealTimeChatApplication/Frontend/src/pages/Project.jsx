import React, { useEffect, useState, useContext } from "react";
import { useLocation } from "react-router-dom";
import axios from "../config/axios";
import { UserContext } from "../context/userContext.jsx";
import {
  initializeSocket,
  receiveMessage,
  sendMessage,
} from "../config/socket.js";
export default function Project({}) {
  const location = useLocation();
  console.log(location);
  const [isSidePanelOpne, setSidePanelOpen] = useState(false);
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState([]);
  const [project, setProject] = useState(location?.state?.project);
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const { user } = useContext(UserContext);
  const messageBox = React.createRef();
  console.log(project);
  const handleUserClick = (id) => {
    setSelectedUserId((prevSelectedUserId) => {
      const newSelectedUserId = new Set(prevSelectedUserId);
      if (newSelectedUserId.has(id)) {
        newSelectedUserId.delete(id);
      } else {
        newSelectedUserId.add(id);
      }

      return newSelectedUserId;
    });
  };

  function addCollaborators() {
    axios
      .put("/add-user", {
        projectId: location.state.project._id,
        users: Array.from(selectedUserId),
      })
      .then((res) => {
        console.log(res.data);
        setModalOpen(false);
      })
      .catch((err) => {
        console.log(err);
      });
  }
  const send = () => {
    console.log("sending", user);
    console.log(message);

    sendMessage("project-message", {
      message,
      sender: user,
    });
    appendOutGoingMessage(message);
    setMessage("");
  };

  useEffect(() => {
    if (!project) {
      console.error("Project ID is undefined, cannot initialize socket.");
      return;
    }
    console.log("projecId is this ", project);
    initializeSocket(project?._id);

    receiveMessage("project-message", (data) => {
      console.log(data);
      appendInCominMessage(data);
    });
    axios
      .get(`/get-project/${location?.state.project?._id}`)
      .then((res) => {
        console.log(res.data.project);
        setProject(res?.data?.project);
        // setFileTree(res.data.project.fileTree || {});
      })
      .catch((err) => console.log(err));
    axios
      .get("/users/all")
      .then((res) => {
        console.log(res);
        setUsers(res.data?.users);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const appendInCominMessage = (message) => {
    const messageBox = document.querySelector(".msg-box");
    const messageList = document.createElement("div");
    messageList.classList.add(
      "incoming",
      "max-w-56",
      "msg",
      "flex",
      "flex-col",
      "p-2",
      "bg-slate-50",
      "w-fit",
      "rounded-md"
    );
    messageList.innerHTML = `
     <small className="opacity-65 text-xs">${message?.sender?.email}</small>
              <p className="text-sm">
               ${message.message}
                
              </p>`;
    messageBox.appendChild(messageList);
  };

  const appendOutGoingMessage = (message) => {
    const messageBox = document.querySelector(".msg-box");
    const messageList = document.createElement("div");
    messageList.classList.add(
      "ml-auto",
      "max-w-56",
      "msg",
      "flex",
      "flex-col",
      "p-2",
      "bg-slate-50",
      "w-fit",
      "rounded-md"
    );
    messageList.innerHTML = `
     <small className="opacity-65 text-xs">${message?.sender?.email}</small>
              <p className="text-sm">
               ${message.message}
                
              </p>`;
    messageBox.appendChild(messageList);
  };

  return (
    <div className="w-screen h-screen flex ">
      <div className="relative left-section flex flex-col h-full min-w-80 bg-slate-300 ">
        <header className="flex justify-between p-2 px-4 w-full bg-slate-200 ">
          <button
            className="flex gap-2 items-center"
            onClick={() => {
              setModalOpen(true);
            }}
          >
            <i className="ri-user-add-fill mr-1"></i>
            <p>Add Collaborator</p>
          </button>
          <button
            className="p-2 flex gap-2"
            onClick={() => {
              setSidePanelOpen(!isSidePanelOpne);
            }}
          >
            {" "}
            <i className="ri-group-fill"></i>
          </button>
        </header>
        <div className="conversation-area flex-grow flex flex-col p-1 ">
          <div
            ref={messageBox}
            className="msg-box  flex-grow w-full flex flex-col gap-2"
          >
            <div className="incoming max-w-56 msg flex flex-col p-2 bg-slate-50 w-fit rounded-md ">
              <small className="opacity-65 text-xs">example@gmail.com</small>
              <p className="text-sm">
                {" "}
                Lorem ipsum dolor sit amet.lorem10 Lorem ipsum dolor sit amet,
                consectetur adipisicing elit. Amet, molestiae.
              </p>
            </div>
            <div className="ml-auto max-w-56  msg flex flex-col p-2 bg-slate-50 w-fit rounded-md ">
              <small className="opacity-65 text-xs">example@gmail.com</small>
              <p className="text-sm"> Lorem ipsum dolor sit amet.</p>
            </div>
          </div>
          <div className="input w-full flex">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="p-2 px-4 border-none outline-none flex-grow"
              placeholder="Enter message"
            />
            <button onClick={send} className=" px-4 bg-zinc-800 text-white">
              <i className="ri-send-plane-fill"></i>
            </button>
          </div>
        </div>
        <div
          className={`sidepanel w-full h-full bg-red-200 absolute transition-all    ${
            isSidePanelOpne ? "translate-x-0" : "-translate-x-full"
          } top-0`}
        >
          <header className="flex justify-between items-center p-2 px-3 bg-slate-200">
            <h1>Collaborators</h1>
            <button
              className="p-2"
              onClick={() => {
                setSidePanelOpen(false);
              }}
            >
              <i className="ri-close-circle-fill text-lg"></i>
            </button>
          </header>
          <div className="users flex flex-col gap-2">
            {project?.users &&
              project?.users.map((user) => (
                <div className="user flex gap-2 items-center  cursor-pointer hover:bg-slate-200 p-2 mt-2">
                  <div className="aspect-square w-fit h-fit flex justify-center items-center rounded-full p-4 text-white bg-slate-600">
                    {" "}
                    <i class="ri-user-fill absolute"></i>
                  </div>
                  <h1 className="font-semibold text-sm">{user.email}</h1>
                </div>
              ))}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-4 rounded-md w-96 max-w-full relative">
            <header className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Select User</h2>
              <button onClick={() => setModalOpen(false)} className="p-2">
                <i className="ri-close-fill"></i>
              </button>
            </header>
            <div className="users-list flex flex-col gap-2 mb-16 max-h-96 overflow-auto">
              {users &&
                users.map((user) => (
                  <div
                    key={user._id}
                    className={`user cursor-pointer hover:bg-slate-200 
                    ${
                      Array.from(selectedUserId).indexOf(user._id) != -1
                        ? "bg-slate-200"
                        : ""
                    }
                   p-2 flex gap-2 items-center`}
                    onClick={() => handleUserClick(user._id)}
                  >
                    <div className="aspect-square relative rounded-full w-fit h-fit flex items-center justify-center p-5 text-white bg-slate-600">
                      <i className="ri-user-fill absolute"></i>
                    </div>
                    <h1 className="font-semibold text-lg">{user.email}</h1>
                  </div>
                ))}
            </div>
            <button
              onClick={addCollaborators}
              className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-blue-600 text-white rounded-md"
            >
              Add Collaborators
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
