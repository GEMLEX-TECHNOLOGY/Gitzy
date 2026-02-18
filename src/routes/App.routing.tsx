import { Route, Routes } from "react-router";
import { Sidebar } from "../components/Sidebar";
import HomePage from "../pages/HomePage";
import RepositoriesPage from "../pages/RepositoriesPage";
import RepositoryPage from "../pages/RepositoryPage";

export const AppRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Sidebar />}>
        <Route index element={<HomePage />} />
        <Route path="chat/:id" element={<div>Chat</div>} />
        <Route path="repositorios" element={<RepositoriesPage />} />
        <Route path="repositorio" element={<RepositoryPage />} />
      </Route>
    </Routes>
  );
};
