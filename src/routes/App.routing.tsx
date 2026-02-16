import { Route, Routes } from "react-router";
import { Sidebar } from "../components/Sidebar";
import HomePage from "../pages/HomePage";

export const AppRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Sidebar />}>
        <Route index element={<HomePage />} />
        <Route path="chat/:id" element={<div>Chat</div>} />
      </Route>
    </Routes>
  );
};
