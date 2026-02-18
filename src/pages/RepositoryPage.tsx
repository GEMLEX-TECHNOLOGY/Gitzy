import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import type { Repository } from "../types/RepositoryHistory";
import GITZYLOGO from "../assets/gitzylogo.avif";
import { motion } from "framer-motion";
import { sileo } from "sileo";
import { FaStar } from "react-icons/fa";
import { FaClock, FaCodePullRequest } from "react-icons/fa6";
import { FileSelectorTable } from "../components/ui/FileSelectorTable";
import { formatBytes, parseSizeToBytes } from "../utils/fileHelpers";

function RepositoryPage() {
  const [searchParams] = useSearchParams();
  const repoUrl = searchParams.get("url");
  const navigate = useNavigate();

  const [selectedIds, setSelectedIds] = useState<Set<string | number>>(
    new Set(),
  );

  const [repoData, setRepoData] = useState<Repository | null>(null);
  const [loading, setLoading] = useState(true);

  const analysisSummary = useMemo(() => {
    if (!repoData) return { count: 0, totalWeight: "0 B" };

    const selectedFiles = repoData.files.filter((f) => selectedIds.has(f.id));
    const totalBytes = selectedFiles.reduce(
      (acc, file) => acc + parseSizeToBytes(file.size || "0"),
      0,
    );

    return {
      count: selectedFiles.length,
      totalWeight: formatBytes(totalBytes),
    };
  }, [selectedIds, repoData]);

  useEffect(() => {
    if (!repoUrl) return;

    const fetchRepoDetail = async () => {
      try {
        setLoading(true);
        const response = await fetch("/db/database.json");
        const data = await response.json();
        const allRepos = data.repositories || data;

        const found = allRepos.find((r: Repository) => r.url === repoUrl);

        if (found) {
          setRepoData(found);
        } else {
          console.log(
            "Repositorio no encontrado en historial, iniciando análisis...",
          );
        }
      } catch (error) {
        console.error("Error fetching repo:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRepoDetail();
  }, [repoUrl]);

  const handleToggle = (filePath: string | number) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(filePath)) newSet.delete(filePath);
      else newSet.add(filePath);
      return newSet;
    });
  };

  const handleStartAnalysis = async () => {
    if (!repoData) return;

    const selectedFilesData = repoData.files.filter((f) =>
      selectedIds.has(f.id),
    );

    const payload = {
      repository: {
        url: repoData.url,
        platform: repoData.platform,
        branch: repoData.branch,
      },
      files: selectedFilesData.map((f) => ({
        path: f.name,
        type: f.type,
        sha: f.sha || "",
      })),
    };

    console.log("Iniciando análisis con:", payload);
    navigate("/analisis", { state: payload });
  };

  if (loading)
    return (
      <motion.div
        className="flex w-full h-screen items-center justify-center"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <img src={GITZYLOGO} alt="Cargando Repositorio" />
      </motion.div>
    );
  if (!repoData || !repoUrl) {
    sileo.error({
      fill: "var(--error-bg)",
      styles: {
        description: "text-[#1B2638] dark:text-[#FAF9F7]",
      },
      title: "¡Ups!",
      description: "No se ha encontrado datos del repositorio.",
    });
    navigate("/", { replace: true });
    return null;
  }

  return (
    <div className="flex px-11 py-10.75 gap-5.75 justify-center">
      <div className="flex flex-col gap-3.75 w-full max-w-300">
        <div className="flex flex-row gap-2">
          <img
            src={repoData.avatar_url}
            alt={`${repoData.owner} avatar`}
            className="w-6 h-6 rounded-full"
          />
          <p className="text-[#A75400] dark:text-[#FAF9F7]">
            {repoData.owner} /{" "}
            <span className="font-bold">{repoData.name}</span>
          </p>
        </div>
        <div className="flex w-full justify-between">
          <span className="text-[#A75400] dark:text-[#FAF9F7]">
            Branch: <span className="font-bold">{repoData.branch}</span>
          </span>
          <div className="flex gap-2.5 items-center">
            <span className="text-[#a75400] dark:text-[#FAF9F7] font-bold flex items-center gap-0.5">
              <FaStar /> {repoData.stars}
            </span>
            <span className="text-[#a75400] dark:text-[#FAF9F7] font-bold flex items-center gap-0.5">
              <FaCodePullRequest /> {repoData.forks}
            </span>
            <span className="text-[#a75400] dark:text-[#FAF9F7] font-bold flex items-center gap-0.5">
              <FaClock /> {repoData.last_update}
            </span>
          </div>
        </div>
        <FileSelectorTable
          files={repoData.files}
          selectedIds={selectedIds}
          onToggle={handleToggle}
        />
      </div>
      <aside className="w-72 flex flex-col gap-4">
        <div className="bg-[#FAFAFA] dark:bg-[#1B2638] p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-[#2D3A4F] sticky top-10">
          <h3 className="text-[#A75400] dark:text-[#FF8300] font-bold text-lg mb-4">
            Resumen de análisis
          </h3>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Archivos:
              </span>
              <span className="font-bold text-[#1B2638] dark:text-white">
                {analysisSummary.count}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Peso total:
              </span>
              <span className="font-bold text-[#1B2638] dark:text-white">
                {analysisSummary.totalWeight}
              </span>
            </div>
          </div>

          <button
            disabled={analysisSummary.count === 0}
            onClick={handleStartAnalysis}
            className="w-full bg-[#FF8300] text-white py-3 rounded-xl font-bold hover:bg-[#E67600] disabled:bg-gray-200 dark:disabled:bg-gray-800 disabled:text-gray-400 transition-all shadow-lg shadow-orange-500/20 active:scale-95 cursor-pointer disabled:cursor-not-allowed"
          >
            Comenzar Análisis
          </button>

          <p className="text-[10px] text-center mt-4 text-gray-400">
            Selecciona archivos para habilitar el motor de análisis de Gitzy.
          </p>
        </div>
      </aside>
    </div>
  );
}

export default RepositoryPage;
