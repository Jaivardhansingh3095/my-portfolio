import { PiFoldersFill } from "react-icons/pi";

const bgKillaStack = ["full stack", "mern", "web app"];

function Projects() {
  return (
    <section className="-mt-10 xl:w-289 h-auto md:h-screen mx-auto px-3 sm:px-10 xl:px-2 flex flex-col">
      <h2 className="flex items-center gap-4 pt-10 pb-5 text-2xl font-outfit text-(--key-text-light) font-semibold">
        <span>My Work</span>
        <PiFoldersFill />
      </h2>
      <div className="grow px-5 pt-10 flex flex-col gap-10">
        <div className="w-full flex md:flex-row flex-col">
          <div className="flex-1/2 flex flex-col gap-3 py-2 px-3">
            <h3 className=" w-full flex items-end justify-between">
              <span className="text-xl font-bold">Burger Killa</span>
              <span className="flex items-center gap-1">
                {bgKillaStack.map((val) => (
                  <span
                    key={val}
                    className={`text-sm ${val === "web app" ? "" : ""}`}
                  >
                    {val}
                  </span>
                ))}
              </span>
            </h3>
            <p>
              Burger Killa brings gourmet burgers straight to your door—built
              with the MERN stack, protected by JWT authentication, and powered
              by seamless Razorpay checkouts for a fast, hassle-free feast.
            </p>
            <div className="flex items-center gap-5">
              <button>Live</button>
              <button>Case Study</button>
            </div>
          </div>
          <div className="flex-1/2"></div>
        </div>
        <div className="mx-auto w-2/3 h-px bg-(--key-text-light)"></div>
      </div>
    </section>
  );
}

export default Projects;
