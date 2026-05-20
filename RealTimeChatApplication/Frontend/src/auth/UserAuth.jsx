import React, { useContext, useEffect, useState } from "react";
import { UserContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
export default function UserAuth({ children }) {
  const { user } = useContext(UserContext);
  const [loading, setloadind] = useState(true);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setloadind(false);
    }
    if (!token) {
      navigate("/login");
    }
    if (!user) {
      navigate("/login");
    }
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }
  return <>{children}</>;
}
