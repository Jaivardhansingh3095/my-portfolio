import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { menuLinks } from "../utils/helper";
import { WiNightClear, WiSunrise, WiSunset } from "react-icons/wi";

function NavMobileMenu({
  handleTheme,
  themeSelector,
}: {
  handleTheme: (val: string) => void;
  themeSelector: string;
}) {
  const [openMenu, setOpenMenu] = useState(false);

  function handleOpenMenu() {
    setOpenMenu((prev) => !prev);
  }
  return (
    <div
      data-theme="rise"
      onClick={handleOpenMenu}
      className={`px-2 py-3 md:hidden flex flex-col justify-center gap-1 group relative ${openMenu ? "z-100" : ""}`}
    >
      <motion.span
        animate={
          openMenu
            ? { transformOrigin: "center", rotate: 45, y: 3.5 }
            : { rotate: 0, y: 0 }
        }
        transition={{ duration: 0.1, ease: "linear" }}
        className={`w-5 h-0.75  rounded-lg ${openMenu ? "bg-(--key-text-light)" : "bg-(--key-text) group-hover:-translate-y-0.5 transition-all duration-150 ease-out"} `}
      />
      <motion.span
        animate={
          openMenu ? { opacity: 0, scaleX: 0 } : { opacity: 100, scaleX: 1 }
        }
        transition={{ duration: 0.1, ease: "linear" }}
        className={`w-5 h-0.5 bg-(--key-text) rounded-lg ${openMenu ? "hidden " : ""}`}
      />
      <motion.span
        animate={
          openMenu
            ? { transformOrigin: "center", rotate: -45, y: -3.5 }
            : { rotate: 0, y: 0 }
        }
        transition={{ duration: 0.1, ease: "linear" }}
        className={`w-5 h-0.75 rounded-lg ${openMenu ? " bg-(--key-text-light)" : "bg-(--key-text) group-hover:translate-y-0.5 transition-all duration-150 ease-out"}`}
      />
      {openMenu && (
        <MenuModal
          open={openMenu}
          handleOpen={handleOpenMenu}
          handleTheme={handleTheme}
          themeSelector={themeSelector}
        ></MenuModal>
      )}
    </div>
  );
}

export default NavMobileMenu;

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

interface MenuModalProps {
  open: boolean;
  handleOpen: () => void; // Or (isOpen: boolean) => void if it toggles a state
  handleTheme: (val: string) => void; // Assumes it receives the selected theme string
  themeSelector: string;
}

function MenuModal({ open, handleTheme, themeSelector }: MenuModalProps) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu-modal"
          data-theme="rise"
          variants={{
            open: {
              clipPath: "circle(150% at 90% 10%)",
              transition: { type: "spring", damping: 15, stiffness: 300 },
            },
            close: {
              clipPath: "circle(0% at 90% 10%)",
              transition: {
                type: "spring",
                damping: 25,
                stiffness: 500,
                mass: 0.6,
              },
            },
          }}
          initial="close"
          animate={open ? "open" : "close"}
          exit="close"
          style={{ willChange: "clip-path" }} //force GPU acceleration
          onClick={(e) => e.stopPropagation()}
          className="unselectable fixed z-90 inset-0 max-w-full max-h-screen bg-linear-220 from-yellow-100 from-60% to-100% to-yellow-300"
        >
          <div className="w-full h-full flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, x: 100, y: -20 }}
              animate={{ opacity: 100, x: 0, y: 0 }}
              transition={{ delay: 0.3, duration: 0.2, ease: "easeOut" }}
              className="text-(--key-text-light) flex flex-col items-center gap-10"
            >
              <ul className="w-full h-full  flex items-center flex-col gap-5">
                {menuLinks.map((mLinks) => (
                  <li
                    key={mLinks.label}
                    className="w-full text-center  ring-3 ring-transparent list-none text-lg sm:text-2xl font-semibold tracking-wider py-3 px-8 active:text-gray-100 active:bg-(--key-primary-light) active:ring-(--key-primary-dark) active:shadow-2xs active:shadow-gray-700 transition-all duration-100 ease-out"
                  >
                    {mLinks.label}
                  </li>
                ))}
              </ul>
              <span className="w-full text-center  ring-3 ring-transparent list-none text-lg sm:text-2xl font-semibold tracking-wider py-3 px-5 sm:px-8 flex flex-col items-center gap-5">
                <span>Themes</span>
                <div className="w-full grid grid-cols-[1fr_1fr_1fr] gap-2  py-2 px-3 sm:px-5 text-sm sm:text-lg relative bg-(--key-bgGrayLightColor) shadow-[0.5px_2px_1px_1px_var(--key-ring-dark)]">
                  <button
                    onClick={() => handleTheme("rise")}
                    className="z-120 flex items-center  gap-2 cursor-pointer"
                  >
                    <WiSunrise
                      className={` size-5 sm:size-6 ${themeSelector !== "rise" ? "text-(--key-primary)" : "text-white"}`}
                    />
                    <span
                      className={` tracking-wide ${themeSelector !== "rise" ? "text-(--key-primary)" : "text-white font-bold"}`}
                    >
                      rise
                    </span>
                  </button>
                  <button
                    onClick={() => handleTheme("dawn")}
                    className="z-120 flex justify-center items-center gap-2 cursor-pointer"
                  >
                    <WiSunset
                      className={`size-5 sm:size-6 ${themeSelector !== "dawn" ? "text-(--key-primary)" : "text-white"}`}
                    />
                    <span
                      className={`${themeSelector !== "dawn" ? "text-(--key-primary)" : "text-white font-bold"}`}
                    >
                      dawn
                    </span>
                  </button>
                  <button
                    onClick={() => handleTheme("dream")}
                    className="z-120  flex justify-center items-center gap-2 cursor-pointer"
                  >
                    <WiNightClear
                      className={`size-5 sm:size-6 ${themeSelector !== "dream" ? "text-(--key-primary)" : "text-white"}`}
                    />
                    <span
                      className={`${themeSelector !== "dream" ? "text-(--key-primary)" : "text-white font-bold"}`}
                    >
                      dream
                    </span>
                  </button>
                  <div
                    className={`absolute top-0 left-0 z-110 w-full h-full flex items-center ${themeSelector === "rise" ? "justify-start" : themeSelector === "dawn" ? "justify-center" : "justify-end"}`}
                  >
                    <motion.div
                      layout
                      transition={{
                        type: "spring",
                        damping: 20,
                        stiffness: 250,
                      }}
                      className={`${themeSelector === "rise" ? "w-[33%] sm:w-[35%]" : themeSelector === "dawn" ? " w-[33%] sm:w-[35%]" : "w-[33%] sm:w-[34%]"} h-full  bg-(--key-primary)`}
                    ></motion.div>
                  </div>
                </div>
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
