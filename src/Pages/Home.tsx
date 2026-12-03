import { Icon } from "@iconify/react/dist/iconify.js";
import Header from "../components/Header";
import Skills from "../components/Skills";
import TypingTextEffect from "../components/TypingText";
import Footer from "../components/Footer";
import Projects from "../components/Projects";
import Stars3D from "../components/Stars3D";
import { usePortfolio } from "../context/PortfolioContext";
import Lazy3D from "../components/Lazy3D";
import Experience from "../components/Experience";
import { CV_HIGHLIGHTS } from "../lib/cvData";

const loadRobot = () => import("../components/RobotModal");
const loadEarth = () => import("../components/Earth");

function Home() {
   const { about, settings } = usePortfolio();

   return (
      <>
         <Stars3D />
         <div className="nebula-glow nebula-purple" />
         <div className="nebula-glow nebula-cyan" />
         <div className="nebula-glow nebula-pink" />
         <Header />
         <div>
            <main className="mt-[90px]" id="smooth-content">
               {/* Banner */}
               <div className="banner-section w-[95vw] lg:max-w-[1400px] relative z-0 mx-auto h-[300px] md:h-[400px] lg:h-[600px] mb-20 overflow-hidden rounded-3xl bg-linear-to-tr from-[#03020c] via-[#0c0835] to-[#04020e]">
                  <Lazy3D
                     load={loadRobot}
                     poster="/posters/robot.webp"
                     posterAlt=""
                     rootMargin="0px"
                     posterClassName="object-cover"
                  />
                  <div className="absolute top-10 w-full z-10 text-center left-1/2 -translate-x-1/2 text-white pointer-events-none">
                     <h1 className="banner-title lg:text-7xl text-2xl md:text-5xl drop-shadow-lg">Hi, I'm {about.name}</h1>
                     <div className="banner-subtitle drop-shadow-md font-bold">
                        <TypingTextEffect text={`I'm a full-stack developer`} />
                     </div>
                  </div>
               </div>

               {/* Highlights */}
               <div className="w-[95vw] lg:max-w-[1200px] mx-auto -mt-10 mb-20 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
                  {CV_HIGHLIGHTS.map((h) => (
                     <div
                        key={h.label}
                        className="rounded-2xl border border-blue-100 bg-white dark:border-white/10 dark:bg-white/5 backdrop-blur-md p-4 md:p-6 text-center shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1)] dark:shadow-none"
                     >
                        <div className="text-3xl md:text-5xl text-[#49D1FF]">{h.value}</div>
                        <div className="font-sans font-semibold text-xs md:text-sm mt-1 text-blue-900 dark:text-white/70">{h.label}</div>
                     </div>
                  ))}
               </div>

               {/* About */}
               <div className="aboutMe" id="aboutMe">
                  <div className="relative md:absolute md:h-[470px] md:overflow-hidden flex md:flex-row flex-col w-full z-0 text-white">
                     <div className="about-text md:w-[60%] md:p-16 p-5">
                        <h2 className="lg:text-6xl md:text-5xl text-2xl mb-5">About me</h2>
                        <p className="h-[270px] overflow-y-auto font-sans font-semibold md:text-lg">{about.bio}</p>
                        <div className="flex items-center mt-4 gap-3">
                           <Icon icon="ph:mouse-simple-bold" className="text-2xl" />
                           <span className="">SCROLL</span>
                        </div>
                     </div>
                     <img src="/me.webp" className="about-img md:w-auto w-60 mx-auto" alt="Portrait of Dang Huynh Huy" loading="lazy" decoding="async" />
                  </div>
               </div>

               {/* Story */}
               <div id="story" className="story my-20 w-[95vw] lg:w-300 relative mx-auto gsap-reveal">
                  <h2 className="text-4xl md:text-6xl text-center">Story</h2>
                  <p className="text-center px-4">Interact with the map below to uncover my story</p>
                  <div className="w-full flex flex-col md:flex-row items-center gap-6 mt-14">
                     <div className="md:w-1/2 w-full h-[350px] md:h-[500px]">
                        <Lazy3D load={loadEarth} poster="/posters/earth.webp" posterAlt="Illustrated globe" />
                     </div>
                     <div className="md:w-1/2 w-full text-[#1D232A] dark:text-white space-y-2 rounded-3xl bg-linear-to-b from-[#E6F9FF] to-white dark:from-white/10 dark:to-white/5 dark:backdrop-blur-md p-5 md:p-10">
                        <div>
                           <h3 className="text-3xl">Location</h3>
                           <p className="font-sans font-semibold">{about.location}</p>
                        </div>
                        <div>
                           <h3 className="text-3xl">When</h3>
                           <p className="font-sans font-semibold">{about.when}</p>
                        </div>
                        <div>
                           <h3 className="text-3xl">Description</h3>
                           <p className="font-sans font-semibold">{about.storyDescription}</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Skills */}
               <div id="skills" className="gsap-reveal">
                  <Skills />
               </div>

               {/* Experience */}
               <div className="gsap-reveal">
                  <Experience />
               </div>

               {/* Projects */}
               <div id="projects" className="gsap-reveal">
                  <Projects />
               </div>

               {/* Contact */}
               <div id="contact" className="pt-40">
                  <div className="contact rounded-3xl text-white text-center md:p-20 p-10 flex flex-col justify-center">
                     <h2 className="md:text-6xl text-4xl">Contact Me</h2>
                     <p className="font-sans w-full lg:w-[80%] mx-auto my-5">
                        Hiring for a full-stack role, or need someone who can take a product from React/Next.js and React Native clients to NestJS
                        APIs on PostgreSQL — tested and shipped through CI/CD? I'd love to hear from you.
                     </p>
                     <div className="flex flex-col md:flex-row gap-4 items-center justify-center w-full">
                        <a href={`mailto:${settings.contactEmail}`} target="_blank" className="w-full sm:w-auto">
                           <button className="hover:bg-white duration-200 hover:text-[#ff4d4d] p-3 w-full sm:w-[20rem] border-4 border-white rounded-md bg-transparent focus:outline-none font-medium text-sm sm:text-base break-all">
                              {settings.contactEmail}
                           </button>
                        </a>
                        <a href={settings.resumeLink} target="_blank" className="w-full sm:w-auto">
                           <button className="p-3 w-full sm:w-[20rem] border-4 border-white hover:bg-transparent hover:text-white duration-200 rounded-md bg-white text-[#b91c1c] focus:outline-none">
                              RESUME
                           </button>
                        </a>
                     </div>
                  </div>
               </div>

               <div className="pt-32"></div>
               <Footer />
            </main>
         </div>
      </>
   );
}

export default Home;
