import QRNurture from "../../../../assets/images/qr_nuture.png";
import QRCounseling from "../../../../assets/images/qr_counsel.jpeg";
import { languagePacks } from "../../../../entities/datas";
import useMenus from "../../../../features/Navbar/useMenus";

const Counsel = ({title}: {title: string}) => {
    const { languageIndex, startPopUp } = useMenus();

    return (
        <article className="flex min-w-0 flex-col rounded-2xl border border-black/10 bg-white/70 p-5 shadow-sm transition-colors duration-300 dark:border-white/10 dark:bg-[#242424] sm:col-span-2 sm:p-6 c_lg:col-span-1">
            <header className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
                <div>
                    <p className="mb-2 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#6e94c7] dark:text-[#93aec6]">
                        03 / Care
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-[#141414] dark:text-[#f4f3f0] sm:text-2xl">
                        {title}
                    </h3>
                </div>
                <span aria-hidden="true" className="mb-1 h-px w-10 shrink-0 bg-[#6e94c7]/60 dark:bg-[#93aec6]/60" />
            </header>
            <div className="grid gap-3 md:grid-cols-2 c_lg:grid-cols-1">
                <button
                    aria-label={languagePacks[languageIndex].aboutChurch.counsel.nurture.title}
                    className="flex min-w-0 items-center gap-4 rounded-xl border border-black/10 bg-[#f4f3f0]/70 p-3 text-left transition-colors hover:border-[#6e94c7]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e94c7] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#93aec6]/50 sm:p-4"
                    onClick={() => startPopUp(languagePacks[languageIndex].aboutChurch.counsel.nurture.title, "https://docs.google.com/forms/d/e/1FAIpQLSclOc3ENeRSNp3gzyt3Xruvfp3ntuvCjuJIoXKeXr-lSIpAkw/viewform")}
                >
                    <img src={QRNurture} alt="" className="w-16 shrink-0 rounded-md sm:w-20" />
                    <span className="min-w-0">
                        <span className="block text-sm font-medium leading-6 text-[#141414] dark:text-[#f4f3f0] sm:text-base">
                            {languagePacks[languageIndex].aboutChurch.counsel.nurture.title}
                        </span>
                        <span className="mt-1 block text-xs font-normal leading-5 text-zinc-600 dark:text-zinc-400 sm:text-sm">
                            {languagePacks[languageIndex].aboutChurch.counsel.nurture.desciption}
                        </span>
                    </span>
                </button>
                <button
                    aria-label={languagePacks[languageIndex].aboutChurch.counsel.counseling.title}
                    className="flex min-w-0 items-center gap-4 rounded-xl border border-black/10 bg-[#f4f3f0]/70 p-3 text-left transition-colors hover:border-[#6e94c7]/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6e94c7] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#93aec6]/50 sm:p-4"
                    onClick={() => startPopUp(languagePacks[languageIndex].aboutChurch.counsel.counseling.title, "https://docs.google.com/forms/d/e/1FAIpQLSfHjzaTOq0CYpptmyrdpmGNFu6oVOV9Qcf-v1p_w6oE7X1z8w/viewform")}
                >
                    <img src={QRCounseling} alt="" className="w-16 shrink-0 rounded-md sm:w-20" />
                    <span className="min-w-0">
                        <span className="block text-sm font-medium leading-6 text-[#141414] dark:text-[#f4f3f0] sm:text-base">
                            {languagePacks[languageIndex].aboutChurch.counsel.counseling.title}
                        </span>
                        <span className="mt-1 block text-xs font-normal leading-5 text-zinc-600 dark:text-zinc-400 sm:text-sm">
                            {languagePacks[languageIndex].aboutChurch.counsel.counseling.desciption}
                        </span>
                    </span>
                </button>
            </div>
        </article>
    )
}

export default Counsel;