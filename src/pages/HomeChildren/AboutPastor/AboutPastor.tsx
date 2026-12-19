import PastorParkProfileImg from "../../../assets/images/pastor-park.png";
import CustomImage from "../../../features/Image/CustomImage";
import PastorTexts from "./PastorTexts";

const AboutPaster = () => {
    return (
        <>
            <section id="pastor" className="relative z-30 grid min-h-screen grid-cols-1 items-center gap-8 bg-white px-6 py-16 text-start transition-colors duration-300 dark:bg-black dark:text-white sm:px-10 sm:py-20 c_md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] c_md:gap-12 c_md:px-[clamp(2rem,8vw,7rem)]">
                <div className="text-[#141414] dark:text-[#f4f3f0]">
                    <PastorTexts profileImg={PastorParkProfileImg} />
                </div>
                <div className="relative hidden min-h-[65svh] items-center justify-center c_md:flex">
                    <CustomImage
                        className="h-auto max-h-[60svh] w-full max-w-xs"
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