import { useSearchParams } from "react-router";
import type { Repository } from "../types/RepositoryHistory";
import { useEffect, useState } from "react";
import { RepositoryLink } from "../components/ui/RepositoryLink";

function RepositoriesPage() {
  const [searchParams] = useSearchParams();
  const [filteredRepos, setFilteredRepos] = useState<Repository[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/db/database.json");
      const data = await response.json();
      const allRepositories: Repository[] = data.repositories;

      const urlPlatform = searchParams.get("platform");
      const urlLanguage = searchParams.get("language");
      const urlProjectType = searchParams.get("projectType");

      let results: Repository[] = [];

      results = allRepositories.filter((repo) => {
        const matchPlatform = urlPlatform
          ? repo.platform === urlPlatform
          : true;
        const matchLang = urlLanguage ? repo.language === urlLanguage : true;
        const matchType = urlProjectType ? repo.type === urlProjectType : true;

        return matchPlatform && matchLang && matchType;
      });

      setFilteredRepos(results);
    };

    fetchData();
  }, [searchParams]);

  return (
    <div className="pt-7.75 px-10">
      <div className="flex gap-3.75 items-center">
        <h1 className="text-3xl font-bold text-[#A75400] dark:text-[#FAF9F7]">
          Resultados de búsqueda
        </h1>
        <span className="text-[#807569] dark:text-[#E6E1DB]">
          Resultados: {filteredRepos.length}
        </span>
      </div>

      <div className="pt-2.25 w-full justify-end flex">
        <select className="px-4 py-2 border border-[#FF8300] bg-white text-[#A75400] rounded-md outline-none cursor-pointer shadow-md dark:bg-[#1B2638] dark:text-[#FAF9F7] font-bold text-[16px] w-56.5 h-11.25">
          <option value="">Ordenar por</option>
          <option value="quality_score_desc">Puntaje de calidad (desc)</option>
          <option value="quality_score_asc">Puntaje de calidad (asc)</option>
          <option value="name_asc">Nombre (A-Z)</option>
          <option value="name_desc">Nombre (Z-A)</option>
        </select>
      </div>

      <div className="flex flex-col gap-4 pt-4.25">
        {filteredRepos.map((repo) => (
          <RepositoryLink
            key={repo.url}
            link={repo.url}
            name={repo.name}
            language={repo.language}
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            stars={repo.stars}
            pullrequest={repo.forks}
            updateAt={repo.last_update}
          />
        ))}
      </div>
    </div>
  );
}

export default RepositoriesPage;
