import React from "react";

export interface ProjectData {
  name: string;
  href: string;
  icon: string;
  desc: React.ReactNode;
}

export interface ProjectCardProps {
  project: ProjectData;
  currentOutlook: 'TECH25' | 'WINTERSUN' | 'OTHER';
}

const Projects = ({ project, currentOutlook }: ProjectCardProps) => {
  const theme = {
    TECH25: {
      text: "text-white",
      textTwo: "text-slate-300",
    },
    WINTERSUN: {
      text: "text-slate-900/60",
      textTwo: "text-slate-500",
    },
    OTHER: {
      text: "text-white",
      textTwo: "text-slate-300",
    },
  };

  return (
    <div className="p-6 sm:p-8 md:p-10 flex flex-col gap-5 rounded-lg text-center cursor-default select-none relative">
      {/* 1. Floating Icon — completely non-interactive */}
      <div className="relative z-20 grid place-items-center px-4 text-5xl md:text-6xl -mt-12 sm:-mt-14 md:-mt-16 lg:-mt-20 mx-auto pointer-events-none">
        <i className={project.icon} />
      </div>

      {/* 2. Project Title — tight inline link only on the letters (or remove <a> if you only want the button clickable) */}
      <h3 className="font-medium text-xl sm:text-2xl md:text-3xl">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block cursor-pointer ${theme[currentOutlook].text} hover:text-[#6366F1] transition-colors duration-200`}
        >
          {project.name}
        </a>
      </h3>

      {/* 3. Description — plain non-clickable text */}
      <div
        className={`text-base sm:text-lg leading-relaxed font-sans select-text ${
          currentOutlook === 'WINTERSUN'
            ? 'text-neutral-500'
            : currentOutlook === 'OTHER'
              ? 'text-neutral-200'
              : 'text-neutral-300'
        }`}
      >
        {project.desc}
      </div>

      {/* 4. Compact Bottom Link Button — only this small pill triggers navigation */}
      <div className="mt-auto pt-2 flex justify-end">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-sm sm:text-base font-medium rounded-md cursor-pointer hover:text-slate-950 duration-200 relative after:absolute after:top-0 after:right-full after:bg-white after:w-full after:h-full after:duration-200 hover:after:translate-x-full after:z-[-1] overflow-hidden"
        >
          <span className="relative z-10">Go to &rarr;</span>
        </a>
      </div>
    </div>
  );
};

export default Projects;

// import React from "react";

// export interface ProjectData {
//   name: string;
//   href: string;
//   icon: string;
//   desc: React.ReactNode;
// }

// export interface ProjectCardProps {
//   project: ProjectData;
//   currentOutlook: 'TECH25' | 'WINTERSUN' | 'OTHER';
// }

// const Projects = ({ project, currentOutlook }: ProjectCardProps) => {
//   const theme = {
//     TECH25: {
//       text: "text-white",
//       textTwo: "text-slate-300",
//     },
//     WINTERSUN: {
//       text: "text-slate-900/60",
//       textTwo: "text-slate-500", 
//     },
//     OTHER: {
//       text: "text-white",
//       textTwo: "text-slate-300",
      
//     }
//   };

//   return (
//     <div className="p-4 sm:p-6 md:p-8 mb-2 flex flex-col gap-4 rounded-lg text-center hover:border-violet-400 duration-200 z-999">
//       <div className="relative z-50 grid place-items-center px-4 text-5xl md:text-6xl -mt-10 sm:-mt-12 md:-mt-14 lg:-mt-16 mx-auto duration-200">
//         <i className={project.icon} />
//       </div>

//       <a href={project.href} target="_blank" rel="noopener noreferrer"
//         className="group flex flex-1 flex-col gap-4 cursor-pointer"
//       >
//         <h3 className={`font-medium text-xl sm:text-2xl md:text-3xl ${theme[currentOutlook].text} hover:text-[#6366F1] transition-all duration-200`}>
//           {project.name}
//         </h3>

//         <div className={`text-lg leading-relaxed font-sans 
//           ${currentOutlook === 'WINTERSUN' 
//             ? 'text-neutral-500' 
//             : currentOutlook === 'OTHER' 
//               ? 'text-neutral-200' 
//               : 'text-neutral-300'
//           }
//         `}>
//           {project.desc}
//         </div>

//         <div className="flex-1 flex justify-between gap-4 items-end">
//           <div className="ml-auto cursor-pointer hover:text-slate-950 duration-200 relative after:absolute after:top-0 after:right-full after:bg-white after:w-full after:h-full after:duration-200 hover:after:translate-x-full after:z-[-1] overflow-hidden">
//             <p className="z-10">Go to &rarr;</p>
//           </div>
//         </div>
//       </a>
//     </div>
//   );
// };

// export default Projects;