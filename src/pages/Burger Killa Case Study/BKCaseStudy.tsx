import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router";

function BKCaseStudy() {
  const navigate = useNavigate();

  return (
    <section className="h-full xl:max-w-289 mx-auto pt-10 px-3 sm:px-10 xl:px-5">
      <div className="w-full h-full flex flex-col">
        {/* Back to home button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-0.5 text-(--key-text-extra-light) hover:text-(--key-text-light) duration-200 ease-linear cursor-pointer"
        >
          <IoIosArrowRoundBack className="size-5" />
          <span className="text-sm">back</span>
        </button>

        {/* Main content */}
        <div className="pt-10 grow bg-red-400"></div>
      </div>
    </section>
  );
}

export default BKCaseStudy;
