import React from "react";
import AppRoutes from "./routes/appRoutes";
import { UserProvider } from "./context/userContext";

export default function App() {
  return (
    <>
      <UserProvider>
        {" "}
        <AppRoutes />
      </UserProvider>
    </>
  );
}
