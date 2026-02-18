import { FaClock, FaStar } from "react-icons/fa";
import { FaArrowUpRightFromSquare, FaCodePullRequest } from "react-icons/fa6";
import { Link } from "react-router";
import { IconLanguage } from "./IconLanguage";
import { motion } from "framer-motion";

export const RepositoryLink = ({
  link,
  name,
  language,
  description,
  stars,
  pullrequest,
  updateAt,
}: {
  link: string;
  name: string;
  language: string;
  description: string;
  stars: number;
  pullrequest: number;
  updateAt: string;
}) => {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link
        key={link}
        to={`/repositorio?url=${encodeURIComponent(link)}`}
        className="block w-full p-4 rounded-lg bg-white dark:bg-[#1B2638] shadow-md dark:text-white  transition-hover duration-300 hover:shadow-lg"
      >
        <div className="gap-5">
          <h3 className="font-bold text-lg">{name}</h3>
          <div className="flex gap-2.5 items-center">
            <span className="text-[13px] text-[#616161] dark:text-[#969696]">
              <IconLanguage language={language} />
            </span>

            <div className="flex gap-0.5 items-center">
              <FaStar
                size={18}
                className="text-[#616161] dark:text-[#969696]"
              />
              <span className="ml-1 font-normal text-[#616161] dark:text-[#969696]">
                {stars}
              </span>
            </div>

            <div className="flex gap-0.5 items-center">
              <FaCodePullRequest
                size={18}
                className="text-[#616161] dark:text-[#969696]"
              />
              <span className="text-[#616161] dark:text-[#969696]">
                {pullrequest}
              </span>
            </div>

            <div className="flex gap-0.5 items-center">
              <FaClock
                size={18}
                className="text-[#616161] dark:text-[#969696]"
              />
              <span className="text-[#616161] dark:text-[#969696]">
                {updateAt}
              </span>
            </div>
          </div>
          <p className="text-[13px] font-normal text-[#7F3E00] dark:text-[#FAF9F7] ">
            {description}
          </p>
          <div className="flex w-full justify-end">
            <FaArrowUpRightFromSquare className="inline-block ml-2 text-[#FF8300]" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
