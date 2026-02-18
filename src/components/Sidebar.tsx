import GITZY from "../assets/gitzylogotipo.png";
import { FaGear, FaMoon, FaPenToSquare, FaSun } from "react-icons/fa6";
import { useEffect, useState } from "react";
import type { RepositoryHistory } from "../types/RepositoryHistory";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink, Outlet } from "react-router";

export const Sidebar = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [repositoryHistory, setRepositoryHistory] = useState<
    RepositoryHistory[]
  >([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = (newTheme: "light" | "dark") => {
    setTheme(newTheme);
    setMenuOpen(false);
  };

  useEffect(() => {
    const storedHistory = async () => {
      try {
        const response = await fetch("/db/database.json");
        const data = await response.json();
        setRepositoryHistory(data);
      } catch (error) {
        console.error("Error loading repository history:", error);
      }
    };
    storedHistory();
  }, []);

  return (
    <div className="flex h-screen w-full bg-[#f4f8fb]">
      <aside className="flex flex-col max-w-63 bg-white dark:bg-[#1b2638] justify-between px-7.5 py-8 gap-8">
        <div className="flex flex-col gap-8 overflow-y-hidden">
          <div className="flex flex-col justify-center gap-8">
            <img src={GITZY} alt="LOGOTIPO" />
            <Link
              to="/"
              className="flex items-center gap-2 cursor-pointer hover:bg-[#FFF1EC] dark:hover:bg-gray-700 transition-colors duration-300 px-2 py-4 w-full rounded-lg"
            >
              <FaPenToSquare className="text-[#A75400] dark:text-[#FAF9F7]" />
              <span className="font-semibold text-[#A75400] dark:text-[#FAF9F7]">
                Nuevo chat
              </span>
            </Link>
          </div>

          <nav className="flex flex-col gap-4">
            <span className="text-sm font-semibold text-[#A75400] dark:text-[#FAF9F7]">
              Historial de repositorios
            </span>
            {repositoryHistory.map((repo) => (
              <NavLink
                key={repo.id}
                to={`/chat/${repo.id}`}
                className={({ isActive }) =>
                  `cursor-pointer transition-colors duration-300 px-2 py-4 w-full rounded-lg block ${
                    isActive
                      ? "bg-[#FFF1EC] dark:bg-gray-700 shadow-sm"
                      : "hover:bg-[#FFF1EC] dark:hover:bg-gray-700"
                  }`
                }
              >
                <span className="font-semibold text-[#A75400] dark:text-[#FAF9F7]">
                  {repo.title}
                </span>
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="relative" ref={null}>
          {menuOpen && (
            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute bottom-14 left-0 bg-white dark:bg-[#1b2638] border border-gray-200 dark:border-gray-700 rounded-md shadow-lg p-2 w-48 z-10"
                >
                  <p className="font-semibold text-md text-[#A75400] dark:text-[#FAF9F7] px-2">
                    Apariencia
                  </p>
                  <button
                    onClick={() => toggleTheme("light")}
                    className={`flex items-center w-full gap-2 mt-2 cursor-pointer transition-colors duration-300 px-2 py-2 rounded-lg ${theme === "light" ? "bg-[#FFF1EC]" : "hover:bg-[#FFF1EC] dark:hover:bg-gray-700"}`}
                  >
                    <FaSun className="text-[#A75400] dark:text-[#FAF9F7]" />
                    <span className="text-sm text-[#A75400] dark:text-[#FAF9F7]">
                      Claro
                    </span>
                  </button>

                  <button
                    onClick={() => toggleTheme("dark")}
                    className={`flex items-center w-full gap-2 mt-2 cursor-pointer transition-colors duration-300 px-2 py-2 rounded-lg ${theme === "dark" ? "bg-gray-700" : "hover:bg-[#FFF1EC] dark:hover:bg-gray-700"}`}
                  >
                    <FaMoon className="text-[#A75400] dark:text-[#FAF9F7]" />
                    <span className="text-sm text-[#A75400] dark:text-[#FAF9F7]">
                      Oscuro
                    </span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
          <footer
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 pt-4 border-t border-gray-100 dark:border-gray-700 cursor-pointer hover:opacity-70 transition-all"
          >
            <FaGear className="text-[#A75400] dark:text-[#FAF9F7] hover:rotate-90 transition-transform duration-500" />
            <span className="font-semibold text-[#A75400] dark:text-[#FAF9F7]">
              Configuración
            </span>
          </footer>
        </div>
      </aside>

      <main className="flex-1 px-7.5 overflow-y-auto bg-[#f4f8fb] dark:bg-[#111828]">
        <Outlet />
      </main>
    </div>
  );
};
