import Slider from "react-slick";
import { Image } from "antd";
import { Icon } from "@iconify/react/dist/iconify.js";
import "slick-carousel/slick/slick.css";
import { useRef } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { useIsMobile } from "../hooks/useIsMobile";

const SliderComponent = (Slider as any).default || Slider;

function Projects() {
   const slider = useRef<any>(null);
   const { projects } = usePortfolio();
   const isMobile = useIsMobile(1024);

   const settings = {
      dots: false,
      infinite: false, // no cloned slides: avoids duplicate headings for screen readers and search engines
      slidesToShow: isMobile ? 1 : 2,
      slidesToScroll: 1,
      autoplay: false,
      arrows: false,
   };

   return (
      <div className="projects w-[95vw] lg:w-300  relative z-0 mx-auto mt-40">
         <h2 className="lg:text-6xl text-4xl md:mb-20 mb-10">Projects</h2>
         <div className="slider-container relative">
            <button
               aria-label="Previous project"
               className="absolute -left-5 md:-left-16 top-1/2 -translate-y-1/2 z-10 text-[#49D1FF] hover:scale-110 duration-200 focus:outline-none"
               onClick={() => slider?.current?.slickPrev()}
            >
               <Icon icon="mdi:chevron-left" className="text-5xl md:text-[5rem]" />
            </button>

            <button
               aria-label="Next project"
               className="absolute -right-5 md:-right-16 top-1/2 -translate-y-1/2 z-10 text-[#49D1FF] hover:scale-110 duration-200 focus:outline-none"
               onClick={() => slider?.current?.slickNext()}
            >
               <Icon icon="mdi:chevron-right" className="text-5xl md:text-[5rem]" />
            </button>
            <SliderComponent ref={slider} {...settings}>
               {projects.map((project, index) => (
                  <div key={index} className="px-4">
                     <div className="flex flex-col gap-6">
                        {/* Image */}
                        <div className="rounded-xl bg-[#49D1FF] w-full max-w-[340px] p-2 shrink-0 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(73,209,255,0.6)]">
                           {project?.thumb ? (
                              <Image src={project.thumb} className="w-full h-auto rounded-xl" alt={project.name} loading="lazy" />
                           ) : (
                              <div className="aspect-video w-full rounded-xl bg-linear-to-br from-[#0c0835] via-[#1b1260] to-[#49D1FF]/60 flex items-center justify-center p-4 text-center text-white text-xl">
                                 {project?.name}
                              </div>
                           )}
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1">
                        <h3 className="md:text-5xl text-3xl text-[#49D1FF] mb-5">{project?.name}</h3>
                        <div>
                           <h4>Description</h4>
                           <p className="font-sans font-semibold mb-4 whitespace-pre-line">{project?.description}</p>
                           <h4>Role</h4>
                           <p className="font-sans font-semibold mb-4">{project?.role}</p>
                           <h4>Technologies Used</h4>
                           <p className="font-sans font-semibold mb-4">{project?.technologies}</p>
                        </div>
                        <div className="flex flex-wrap gap-4 items-center justify-start mt-4">
                           {project?.type === "app" && (
                              <>
                                 <a href={project?.ios} target="_blank">
                                    <button className="p-3 w-40 border-4 border-[#49D1FF] hover:bg-transparent hover:text-[#49D1FF] duration-200 rounded-md bg-[#49D1FF] text-[#050414] focus:outline-none">
                                       IOS
                                    </button>
                                 </a>
                                 <a href={project?.android} target="_blank">
                                    <button className="p-3 w-40 border-4 border-[#49D1FF] hover:bg-transparent hover:text-[#49D1FF] duration-200 rounded-md bg-[#49D1FF] text-[#050414] focus:outline-none">
                                       Android
                                    </button>
                                 </a>
                              </>
                           )}
                           {project?.type === "web" && project?.link && (
                              <a href={project?.link} target="_blank">
                                 <button className="p-3 w-40 border-4 border-[#49D1FF] hover:bg-transparent hover:text-[#49D1FF] duration-200 rounded-md bg-[#49D1FF] text-[#050414] focus:outline-none">
                                    Link
                                 </button>
                              </a>
                           )}
                        </div>
                        </div>
                     </div>
                  </div>
               ))}
            </SliderComponent>
         </div>
      </div>
   );
}

export default Projects;
