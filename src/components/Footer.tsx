import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa6";
import { AiFillMail } from "react-icons/ai";

import { motion } from "motion/react";

import { XLogoIcon } from "../utils/svg/XLogoIcon";

function Footer() {
  return (
    <div className="w-full max-w-289 mx-auto pt-7 pb-3 px-3 sm:px-10 xl:px-2 text-(--key-text-light)">
      <div className="w-full flex flex-col-reverse sm:flex-row justify-center gap-5 sm:gap-0 sm:justify-between items-center">
        <p className="text-sm sm:text-[1rem]">
          &copy; design by{" "}
          <span className="relative tracking-wide font-semibold font-storyscript">
            Jaivardhan
            {/* <motion.div
              initial={{ perspectiveOrigin: "left", rotateZ: 100 }}
              animate={{}}
              className="w-30 h-25 bg-red-400 absolute -top-30 left-0"
            ></motion.div> */}
          </span>
          .
        </p>
        <div className="flex items-center gap-1">
          <a
            href="https://github.com/Jaivardhansingh3095"
            target="blank"
            className="py-1 px-1.5 cursor-pointer hover:bg-(--key-bg-icon-light) rounded-xs transition-all duration-150 ease-in"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/jaivardhan-singh-a57bb7136/"
            target="blank"
            className="py-1 px-1.5 cursor-pointer hover:bg-(--key-bg-icon-light) rounded-xs transition-all duration-150 ease-in"
          >
            <FaLinkedin />
          </a>
          <div className="py-1 px-1.5 cursor-pointer hover:bg-(--key-bg-icon-light) rounded-xs transition-all duration-150 ease-in">
            <AiFillMail />
          </div>
          <a
            href="https://x.com/jaivardhan3030"
            target="blank"
            className="py-1 px-1.5 cursor-pointer hover:bg-(--key-bg-icon-light) rounded-xs transition-all duration-150 ease-in"
          >
            <XLogoIcon width="16" height="16" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
