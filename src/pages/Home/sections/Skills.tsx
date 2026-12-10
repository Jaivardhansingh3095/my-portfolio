import { LuCodeXml } from "react-icons/lu";
import { TechStackHoneycomb } from "../../../components/TechStackHoneycomb";

function Skills() {
  return (
    <section
      id="skills"
      className="w-full xl:w-289 h-150 xss:h-160 sms:h-auto md:h-150 mx-auto px-3 py-15 sm:px-10 xl:px-2 flex flex-col"
    >
      <h2 className="flex items-center gap-4 pt-10 pb-5 text-xl md:text-2xl font-outfit text-(--key-text-light) font-semibold">
        <span>Tech Stack</span>
        <LuCodeXml />
      </h2>
      <div className="grow">
        {/* tech stack hexagonnal */}
        <TechStackHoneycomb />
      </div>
    </section>
  );
}

export default Skills;
