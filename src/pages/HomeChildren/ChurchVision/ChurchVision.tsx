import TWCDarkLogo from "@/assets/images/twc_dark_mode.png";
import TWCLightLogo from "@/assets/images/twc_light_mode.png";
import VisionTexts from "./VisionTexts";
import useDarkMode from "../../../features/Button/useDarkMode";

const ChurchVision = () => {
    const { darkMode } = useDarkMode();

    return (
        <section id="vision" className="relative z-20 grid min-h-screen grid-cols-1 items-center gap-10 bg-[#f4f3f0] px-6 py-16 text-[#141414] transition-colors duration-300 dark:bg-[#1b1b1b] dark:text-[#f4f3f0] sm:px-10 sm:py-20 c_image:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] c_image:gap-14 c_image:px-[clamp(2rem,8vw,7rem)]">
            <div className="mx-auto hidden w-full max-w-sm c_image:block">
                <img src={darkMode ? TWCDarkLogo : TWCLightLogo} alt="The Word Church" className="aspect-square h-auto w-full object-contain" />
            </div>
            <VisionTexts />
        </section>
    )
}

export default ChurchVision;