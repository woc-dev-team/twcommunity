import useMenus from "../../../features/Navbar/useMenus";
import { languagePacks } from "../../../entities/datas";

const VisionTexts = () => {
    const { languageIndex } = useMenus();

    return (
        <div className="z-30 w-full">
            <p className="mb-7 text-[clamp(1.75rem,4vw,3.5rem)] font-semibold leading-tight tracking-[-0.035em] text-[#141414] dark:text-[#f4f3f0]">
                {languagePacks[languageIndex].visionTexts.title}
            </p>
            <p className="mt-5 break-keep text-sm font-light leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8 c_image:text-lg">
                <span className="font-medium text-[#141414] dark:text-[#f4f3f0]">{languagePacks[languageIndex].visionTexts.twc}</span>
                {languagePacks[languageIndex].visionTexts.p1}
            </p>
            <p className="mt-4 break-keep text-sm font-light leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8 c_image:text-lg">
                <span className="font-medium text-[#141414] dark:text-[#f4f3f0]">{languagePacks[languageIndex].visionTexts.twc}</span>
                {languagePacks[languageIndex].visionTexts.p2.pStart}
                <span className="font-medium text-[#141414] dark:text-[#f4f3f0]">
                    {languagePacks[languageIndex].visionTexts.p2.pSpan}
                </span>
                {languagePacks[languageIndex].visionTexts.p2.pEnd}
            </p>
            <p className="break-keep text-sm font-light leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8 c_image:text-lg">
                {languagePacks[languageIndex].visionTexts.p2.pDescription}
            </p>
            <p className="mt-4 break-keep text-sm font-light leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8 c_image:text-lg">
                <span className="font-medium text-[#141414] dark:text-[#f4f3f0]">{languagePacks[languageIndex].visionTexts.twc}</span>
                {languagePacks[languageIndex].visionTexts.p3.pStart}
            </p>
            <p className="break-keep text-sm font-light leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8 c_image:text-lg">
                {languagePacks[languageIndex].visionTexts.p3.pDescription}
            </p>
            <p className="mt-4 break-keep text-sm font-light leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8 c_image:text-lg">
                <span className="font-medium text-[#141414] dark:text-[#f4f3f0]">{languagePacks[languageIndex].visionTexts.twc}</span>
                {languagePacks[languageIndex].visionTexts.p4}
            </p>
            <p className="mt-4 break-keep text-sm font-light leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base sm:leading-8 c_image:text-lg">
                <span className="font-medium text-[#141414] dark:text-[#f4f3f0]">{languagePacks[languageIndex].visionTexts.twc}</span>
                {languagePacks[languageIndex].visionTexts.p5}
            </p>
            <p className="mt-6 break-keep border-l-2 border-[#6e94c7] pl-4 text-sm font-medium leading-7 text-[#141414] dark:border-[#93aec6] dark:text-[#f4f3f0] sm:text-base sm:leading-8 c_image:text-lg">
                {languagePacks[languageIndex].visionTexts.p6}
            </p>
        </div>
    )
}

export default VisionTexts;