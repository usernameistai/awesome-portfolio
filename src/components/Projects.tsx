import React from "react";
import { theme } from "../data/themeData";
import { LinkIcon } from "@animateicons/react/lucide";

export interface ProjectData {
  name: string;
  href: string;
  icon: string;
  desc: React.ReactNode;
};

export interface ProjectCardProps {
  project: ProjectData;
  currentOutlook: 'TECH25' | 'WINTERSUN' | 'OTHER';
};

const Projects = ({ project, currentOutlook }: ProjectCardProps) => {
  const topper = "relative p-6 sm:p-8 md:p-10 flex flex-col gap-5 rounded-lg text-center cursor-default select-none";
  const top = "relative z-20 grid place-items-center px-4 text-5xl md:text-6xl -mt-12 sm:-mt-14 md:-mt-16 lg:-mt-20 mx-auto pointer-events-none";
  const a = "inline-block cursor-pointer hover:text-[#6366F1] transition-colors duration-200";
  const otherStuff = "text-base sm:text-lg leading-relaxed font-sans select-text";
  const stuff = "group inline-flex rounded-xl p-px backdrop-blur-xl hover:scale-105 transition-all duration-300";
  const morestuff = "inline-flex items-center gap-2 rounded-[11px] px-4 py-2 text-sm sm:text-base font-medium backdrop-blur-xl transition-all duration-300 ease-in"
  
  return (
    <div className={topper}>
      <div className={top}>
        <i className={project.icon} />
      </div>

      <h3 className="font-medium text-xl sm:text-2xl md:text-3xl">
        <a href={project.href} target="_blank" rel="noopener noreferrer"
          className={`${a} ${theme[currentOutlook].text}`}
        >
          {project.name}
        </a>
      </h3>

      <div className={`${otherStuff} ${theme[currentOutlook].projectDesc}`}>
        {project.desc}
      </div>

      <div className="mt-auto pt-2 flex justify-end backdrop-blur-xl">
        <a href={project.href} target="_blank" rel="noopener noreferrer"
          className={`${stuff} ${theme[currentOutlook].projectButtonOne} `} 
        >
          <span className={`${morestuff} ${theme[currentOutlook].projectButtonTwo}`} >
            <LinkIcon className="w-4 h-4 text-sky-300 group-hover:text-purple-300 transition-colors" />
            <span className="w-px h-5 bg-linear-to-b from-purple-400 via-cyan-300 to-blue-400" />
            <span className="relative -top-0.7 leading-none">Go to</span>
          </span>
        </a>
      </div>
    </div>
  );
};

export default Projects;