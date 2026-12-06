import { LuCodeXml } from "react-icons/lu";

function Skills() {
  return (
    <section
      id="skills"
      className=" xl:w-289 h-auto md:h-screen mx-auto px-3 py-15 sm:px-10 xl:px-2 flex flex-col"
    >
      <h2 className="flex items-center gap-4 pt-10 pb-5 text-xl md:text-2xl font-outfit text-(--key-text-light) font-semibold">
        <span>Tech Stack</span>
        <LuCodeXml />
      </h2>
      <div className="lg:grow flex md:flex-row flex-col">
        {/* tech stack hexagonnal */}
        <div className="flex-1/2 flex justify-center items-center gap-20">
          <div className="w-20 h-24 hex-clipped bg-red-500 inset-shadow-2xs inset-shadow-gray-400"></div>
          <div className="w-20 h-25 hex-clipped bg-blue-400"></div>
        </div>

        {/* stack breaker game */}
        <div className="flex-1/2"></div>
      </div>
    </section>
  );
}

export default Skills;
