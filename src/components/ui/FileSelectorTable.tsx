import { FaArrowLeft, FaFile, FaFolder } from "react-icons/fa6";
import type { RepoFile } from "../../types/RepositoryHistory";
import { useState, useMemo } from "react";

interface FileTableProps {
  files: RepoFile[];
  selectedIds: Set<string | number>;
  onToggle: (id: string | number) => void;
  isLoadingFiles?: boolean;
}
export const FileSelectorTable = ({
  files,
  selectedIds,
  onToggle,
}: FileTableProps) => {
  const [currentPath, setCurrentPath] = useState<string | null>(null);

  const visibleFiles = useMemo(() => {
    return files.filter((file) => {
      if (!currentPath) {
        return !file.name.includes("/");
      }

      const isInCurrentFolder = file.name.startsWith(currentPath + "/");
      if (!isInCurrentFolder) return false;

      const relativePath = file.name.replace(currentPath + "/", "");
      return !relativePath.includes("/");
    });
  }, [files, currentPath]);

  const handleFolderClick = (folderName: string) => {
    setCurrentPath(folderName);
  };

  const goBack = () => {
    if (!currentPath) return;
    const parts = currentPath.split("/");
    parts.pop();
    const parentPath = parts.length > 0 ? parts.join("/") : null;
    setCurrentPath(parentPath);
  };

  return (
    <div className="w-full bg-white dark:bg-[#1B2638] rounded-xl border border-gray-200 dark:border-[#2D3A4F] overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-[#25334a] border-b border-gray-200 dark:border-[#2D3A4F]">
        <div className="flex items-center gap-2">
          {currentPath && (
            <button
              onClick={goBack}
              className="p-1.5 hover:bg-gray-200 dark:hover:bg-[#314158] rounded-md text-[#A75400] dark:text-[#969696] transition-colors"
              title="Volver"
            >
              <FaArrowLeft size={14} />
            </button>
          )}
          <nav className="flex items-center text-xs font-mono text-gray-500 dark:text-gray-400">
            <span className={!currentPath ? "text-[#FF8300] font-bold" : ""}>
              root
            </span>
            {currentPath?.split("/").map((part, i) => (
              <span key={i} className="flex items-center">
                <span className="mx-1 text-gray-300">/</span>
                <span
                  className={
                    i === currentPath.split("/").length - 1
                      ? "text-[#FF8300] font-bold"
                      : ""
                  }
                >
                  {part}
                </span>
              </span>
            ))}
          </nav>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
          {visibleFiles.length} elementos
        </span>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left text-[11px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest border-b border-gray-100 dark:border-[#2D3A4F]">
            <th className="px-6 py-3">Nombre</th>
            <th className="px-6 py-3 w-32">Tipo</th>
            <th className="px-6 py-3 w-24 text-right">Tamaño</th>
            <th className="px-6 py-3 w-16 text-center">Analizar</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50 dark:divide-[#25334a]">
          {visibleFiles.map((file) => (
            <tr
              key={file.id}
              className="group hover:bg-orange-50/20 dark:hover:bg-[#1e2d45] transition-all"
            >
              <td className="px-6 py-4">
                <div
                  className={`flex items-center gap-3 ${file.type === "tree" ? "cursor-pointer" : ""}`}
                  onClick={() =>
                    file.type === "tree" && handleFolderClick(file.name)
                  }
                >
                  {file.type === "tree" ? (
                    <FaFolder className="text-[#FF8300] group-hover:scale-110 transition-transform" />
                  ) : (
                    <FaFile className="text-gray-400 dark:text-gray-600" />
                  )}
                  <span
                    className={`text-sm ${file.type === "tree" ? "font-semibold text-[#1B2638] dark:text-[#FAF9F7]" : "text-gray-600 dark:text-[#969696]"}`}
                  >
                    {currentPath
                      ? file.name.replace(`${currentPath}/`, "")
                      : file.name}
                  </span>
                </div>
              </td>
              <td className="px-6 py-4 text-xs text-gray-400 italic">
                {file.type === "tree" ? "Carpeta" : "Archivo"}
              </td>
              <td className="px-6 py-4 text-xs text-right font-mono text-gray-400">
                {file.size || "---"}
              </td>
              <td className="px-6 py-4 text-center">
                {file.type === "blob" && (
                  <input
                    type="checkbox"
                    checked={selectedIds.has(file.id)}
                    onChange={() => onToggle(file.id)}
                    className="w-4 h-4 rounded border-gray-300 text-[#FF8300] focus:ring-[#FF8300] accent-[#FF8300] cursor-pointer"
                  />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {visibleFiles.length === 0 && (
        <div className="py-20 text-center text-gray-400 text-sm italic">
          Esta carpeta está vacía
        </div>
      )}
    </div>
  );
};
