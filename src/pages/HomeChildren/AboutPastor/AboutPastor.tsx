import PastorParkProfileImg from "../../../assets/images/pastor-park.png";
import CustomImage from "../../../features/Image/CustomImage";
import PastorTexts from "./PastorTexts";

const AboutPaster = () => {
    return (
        <>
            <section id="pastor" className="relative z-30 grid min-h-screen grid-cols-1 items-center bg-white px-6 py-16 text-start transition-colors duration-300 dark:bg-black dark:text-white sm:px-10 sm:py-20 c_md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] c_md:gap-8 c_md:px-[clamp(2rem,8vw,7rem)]">
                <div className="min-w-0 text-[#141414] dark:text-[#f4f3f0]">
                    <PastorTexts profileImg={PastorParkProfileImg} />
                </div>
                <div className="hidden min-w-0 min-h-[65svh] items-center justify-center c_md:flex c_md:justify-end">
                    <CustomImage
                        className="h-auto max-h-[55svh] w-full max-w-xs object-contain"
                        alt="목사님 프로필 이미지"
                        src={PastorParkProfileImg}
                        gradation=""
                    />
                </div>
            </section>
        </>
    )
}

export default AboutPaster;