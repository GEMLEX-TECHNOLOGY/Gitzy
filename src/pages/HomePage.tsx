import { useState } from "react";
import { FaLink } from "react-icons/fa6";
import { useNavigate } from "react-router";

function HomePage() {
  const [platform, setPlatform] = useState("");
  const [language, setLanguage] = useState("");
  const [projectType, setProjectType] = useState("");
  const [repoLink, setRepoLink] = useState("");

  const navigate = useNavigate();

  const projectTypes = ["Web", "Mobile", "Data Science", "DevOps", "Library"];
  const languages = ["JavaScript", "Python", "Java", "Go", "TypeScript"];

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (repoLink.trim() !== "") {
      params.append("repoLink", repoLink.trim());
      navigate(`/repositorio?url=${encodeURIComponent(repoLink.trim())}`);
      return;
    } else {
      if (platform) params.append("platform", platform);
      if (language) params.append("language", language);
      if (projectType) params.append("projectType", projectType);

      if (params.toString() === "") {
        alert("Por favor selecciona un filtro o ingresa un link.");
        return;
      }
      navigate(`/repositorios?${params.toString()}`);
    }
  };

  const isLinkDisabled =
    platform !== "" || language !== "" || projectType !== "";
  const isFiltersDisabled = repoLink !== "";

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="font-bold text-[#A75400] dark:text-[#FAF9F7] text-[49px]">
        Analiza la calidad de código
      </h1>

      <div className="flex flex-col gap-10 mt-10 justify-center items-center">
        <div
          className={`flex gap-5 transition-opacity ${isFiltersDisabled ? "opacity-30 pointer-events-none" : "opacity-100"}`}
        >
          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="px-4 py-2 border border-[#FF8300] bg-white text-[#A75400] rounded-md outline-none cursor-pointer shadow-md dark:bg-[#1B2638] dark:text-[#FAF9F7] font-bold text-[16px] w-56.5 h-11.25"
          >
            <option value="">Plataforma</option>
            <option value="Github">Github</option>
            <option value="Gitlab">Gitlab</option>
            <option value="Azure DevOps">Azure DevOps</option>
          </select>

          <select
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="px-4 py-2 border border-[#FF8300] bg-white text-[#A75400] rounded-md outline-none cursor-pointer shadow-md dark:bg-[#1B2638] dark:text-[#FAF9F7] font-bold text-[16px] w-56.5 h-11.25"
          >
            <option value="">Tipo de proyecto</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="px-4 py-2 border border-[#FF8300] bg-white text-[#A75400] rounded-md outline-none cursor-pointer shadow-md dark:bg-[#1B2638] dark:text-[#FAF9F7] font-bold text-[16px] w-56.5 h-11.25"
          >
            <option value="">Lenguaje</option>
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-4.75 justify-center items-center">
          <div className="w-70 h-px bg-[#9E9284]/50 dark:bg-[#9E9284]/30"></div>
          <span className="text-[#9E9284]/50 dark:text-[#FAF9F7]/30 font-medium">
            O pega un link directo
          </span>
          <div className="w-70 h-px bg-[#9E9284]/50 dark:bg-[#9E9284]/30"></div>
        </div>

        <div className="flex gap-9 items-center">
          <div
            className={`relative flex items-center transition-opacity ${isLinkDisabled ? "opacity-30 pointer-events-none" : "opacity-100"}`}
          >
            <FaLink className="absolute left-3 text-[#FF8300] dark:text-[#9E9284] pointer-events-none" />
            <input
              type="text"
              value={repoLink}
              onChange={(e) => setRepoLink(e.target.value)}
              placeholder="https://github.com/usuario/repositorio"
              className="w-113 h-10.5 bg-[#FFF1EC] dark:bg-[#1B2638] border border-[#FF8300] rounded-md pl-10 pr-3 py-2 text-[#1B2638] dark:text-[#FAF9F7] placeholder-[#9E9284] outline-none shadow-md focus:ring-1 focus:ring-[#FF8300]"
            />
          </div>

          <button
            onClick={handleSearch}
            className="w-42 h-10.5 px-6 flex items-center justify-center bg-[#D16A02] text-white cursor-pointer rounded-md font-bold text-[16px] shadow-md hover:bg-[#e67300] transition-all active:scale-95"
          >
            Buscar
          </button>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
