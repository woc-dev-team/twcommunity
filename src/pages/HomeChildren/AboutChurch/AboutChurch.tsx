import Counsel from "./Actives/Counsel";
import Directions from "./Actives/Directions";
import { languagePacks } from "../../../entities/datas";
import useMenus from "../../../features/Navbar/useMenus";
import ChurchNews from "./Actives/ChurchNews";

const AboutChurch = () => {
    const { languageIndex } = useMenus();

    return (
        <>
            <section id="info" className="w-full bg-[#f4f3f0] px-5 py-16 text-[#141414] transition-colors duration-300 dark:bg-[#1b1b1b] dark:text-[#f4f3f0] sm:px-8 sm:py-20 lg:px-12">
                <header className="mx-auto mb-10 max-w-[1180px] text-center sm:mb-14">
                    <p className="mb-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-[#6e94c7] dark:text-[#93aec6] sm:text-xs">
                        Visit · Connect · Grow
                    </p>
                    <h2 className="text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-tight tracking-[-0.04em]">
                        {languagePacks[languageIndex].aboutChurch.title}
                    </h2>
                </header>

                <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-start gap-5 text-left sm:gap-6 md:grid-cols-2 c_lg:grid-cols-3">
                    <Directions title={languagePacks[languageIndex].aboutChurch.directions} />
                    <ChurchNews title={languagePacks[languageIndex].aboutChurch.news.title} />
                    <Counsel title={languagePacks[languageIndex].aboutChurch.counsel.title} />
                </div>
            </section>
        </>
    )
}

export default AboutChurch;