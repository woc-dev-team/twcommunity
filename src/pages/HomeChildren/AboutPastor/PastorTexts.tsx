import CustomImage from "../../../features/Image/CustomImage";
import { PastorTextsProps } from "../../../entities/interface";
import useMenus from "../../../features/Navbar/useMenus";
import { languagePacks } from "../../../entities/datas";
import useBlog from "../../../features/NaverBlogs/useBlog";

const PastorTexts = ({ profileImg }: PastorTextsProps) => {
    const { languageIndex } = useMenus();
    const { openPopup } = useBlog();

    return (
        <>
            <p className="text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-tight tracking-[-0.04em] text-[#141414] dark:text-[#f4f3f0]">{languagePacks[languageIndex].pastorTexts.title}</p>
            <div className="my-6 flex min-w-0 justify-center c_md:hidden">
                <CustomImage
                    className="h-auto max-h-[35svh] w-full max-w-xs object-contain"
                    alt="목사님 프로필 이미지"
                    src={profileImg}
                    gradation=""
                />
            </div>
            <p className="mt-3 text-lg font-medium text-[#6e94c7] dark:text-[#93aec6] sm:text-xl">{languagePacks[languageIndex].pastorTexts.name}</p>
            <div className="mt-6 space-y-4 text-base font-light leading-8 text-zinc-600 dark:text-zinc-300 sm:mt-8 sm:text-lg sm:leading-9">
                <p>{languagePacks[languageIndex].pastorTexts.p1}</p>
                <button onClick={() => openPopup("https://ofchurch.github.io/")} className="text-start underline decoration-[#6e94c7]/50 underline-offset-4 transition-colors hover:text-[#6e94c7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6e94c7] dark:decoration-[#93aec6]/50 dark:hover:text-[#93aec6]">
                    {languagePacks[languageIndex].pastorTexts.p2}
                </button>
                <p>{languagePacks[languageIndex].pastorTexts.p3}</p>
                <p>{languagePacks[languageIndex].pastorTexts.p4}</p>
                <p>{languagePacks[languageIndex].pastorTexts.p5}</p>
            </div>
        </>
    )
}

export default PastorTexts;