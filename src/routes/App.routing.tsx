import { Route, Routes } from "react-router";
import { Sidebar } from "../components/Sidebar";

export const AppRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Sidebar />}>
        <Route index element={<div>Home</div>} />
        <Route path="chat/:id" element={<div>Chat</div>} />
      </Route>
    </Routes>
  );
};
