import { IoMdMail } from "react-icons/io";

import { motion, type Variants } from "motion/react";

const divVariants: Variants = {
  offscreen: {
    y: 40,
    opacity: 0,
  },
  onscreen: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

function Contact() {
  return (
    <section
      id="connect"
      className="w-full xl:w-289 h-auto md:h-screen mx-auto px-3 pt-5 pb-15 md:py-5 sm:px-10 xl:px-2 flex flex-col"
    >
      <div className="grow flex justify-center items-center">
        <div className="w-[70%] h-[60%]  rounded-lg ring-2 ring-(--key-primary-dark) shadow-img-lr bg-linear-60 from-0% from-(--key-primary-light) to-60% to-(--key-bgColorDark)"></div>
      </div>
    </section>
  );
}

export default Contact;
