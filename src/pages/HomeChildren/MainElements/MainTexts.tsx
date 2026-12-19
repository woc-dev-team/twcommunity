import { languagePacks } from "../../../entities/datas";
import useMenus from "../../../features/Navbar/useMenus";
import useBlog from "../../../features/NaverBlogs/useBlog";
import { FaInstagram, FaYoutube, FaRegNewspaper } from "react-icons/fa";
import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';
import lightHouseIcon from "../../../assets/images/light_house_icon.png";

// 1. 부모로부터 받을 함수에 대한 타입을 정의합니다.
interface MainTextsProps {
    onLocationClick: () => void;
}

const MainTexts = ({ onLocationClick }: MainTextsProps) => {
    // 2. 더 이상 useMaps 훅이 필요 없으므로 제거합니다.
    const { languageIndex } = useMenus(); 
    const { openPopup } = useBlog();

    return (
        <>    
            {/* 이미지 위에 겹칠 텍스트 레이어 */}
            <a
                href="https://lhm.kr/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6e94c7]"
            >
                <img
                    src={lightHouseIcon}
                    alt="light house icon"
                    className="mb-3 w-20 object-contain brightness-100 contrast-100 dark:brightness-0 dark:contrast-200 dark:invert sm:w-24 c_image:w-28"
                />
            </a>
            <span className="mb-3 px-1 text-[0.7rem] font-semibold tracking-[0.2em] text-[#6e94c7] dark:text-[#93aec6] sm:text-xs">
                WELCOME TO THE WORD CHURCH
            </span>
            <h1 className="max-w-[13ch] px-1 text-[clamp(2.5rem,6.4vw,5.5rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-[#141414] dark:text-[#f4f3f0]">
                {languagePacks[languageIndex].mainTexts?.title}
            </h1>
            <p className="mt-5 max-w-lg px-1 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base c_image:text-lg">
                {languagePacks[languageIndex].mainTexts?.word}
            </p>
            <button
                onClick={onLocationClick}
                className="mt-7 inline-flex w-fit items-center rounded-full border border-black/15 px-5 py-3 text-sm font-medium text-[#141414] transition-colors hover:border-[#6e94c7] hover:bg-[#6e94c7]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e94c7] dark:border-white/20 dark:text-[#f4f3f0] dark:hover:border-[#93aec6] dark:hover:bg-[#93aec6]/10"
            >
                {languagePacks[languageIndex].mainTexts?.location}
            </button>
            <div className="mt-9 flex w-fit items-center gap-5">
                <Tippy content="더워드처치 유튜브" key={"youtube"}>
                    <button 
                        aria-label="YouTube"
                        className="transition-transform duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6e94c7]" 
                        onClick={() => openPopup("https://www.youtube.com/@라이트하우스노원")}>
                            <FaYoutube className="h-5 w-5 text-zinc-600 transition-colors hover:text-red-600 dark:text-zinc-300 sm:h-6 sm:w-6"/>
                    </button>
                </Tippy>
                <Tippy content="더워드처치 인스타그램" key={"instagram"}>
                    <button 
                        aria-label="Instagram"
                        className="transition-transform duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6e94c7]" 
                        onClick={() => openPopup("https://www.instagram.com/p/DBsdQS8SccW/?img_index=2")}>
                            <FaInstagram className="h-5 w-5 text-zinc-600 transition-colors hover:text-[#8134af] dark:text-zinc-300 sm:h-6 sm:w-6"/>
                    </button>
                </Tippy>
                <Tippy content="더워드처치 블로그" key={"blog"}>
                    <button
                        aria-label="Blog"
                        className="transition-transform duration-300 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6e94c7]" 
                        onClick={() => openPopup("https://blog.naver.com/thewordchurch__")}>
                            <FaRegNewspaper className="h-5 w-5 text-zinc-600 transition-colors hover:text-[#2db400] dark:text-zinc-300 sm:h-6 sm:w-6"/>
                    </button>
                </Tippy>
            </div>
        </>
    )
}

export default MainTexts;