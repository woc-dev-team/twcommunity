import { useState } from "react";
import MainTexts from "./MainTexts";
import Modal from "../../../features/Modal/Modal";
import NaverMaps from "../../../features/NaverMaps/NaverMaps";
import ChurchImage from "../../../assets/images/twc_front_door.jpeg"
import CustomImage from "../../../features/Image/CustomImage";
import { languagePacks } from "../../../entities/datas";
import useMenus from "../../../features/Navbar/useMenus";

const MainElements = () => {
    const { languageIndex } = useMenus();
    const [isMapOpen, setIsMapOpen] = useState(false);

    const handleLocationClick = () => setIsMapOpen(true);

    return (
        <>
            <Modal title={languagePacks[languageIndex].modal.title} open={isMapOpen} handler={() => setIsMapOpen(false)} close={languagePacks[languageIndex].modal.close}>
                <NaverMaps className="w-full h-full" />
            </Modal>
            
            <section className="grid min-h-[calc(100svh-4rem)] grid-cols-1 overflow-hidden bg-white text-start transition-colors duration-300 dark:bg-black c_image:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
                <div className="relative z-10 flex min-h-[29rem] flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 c_image:px-[clamp(2rem,7vw,7rem)] c_image:py-20">
                    <MainTexts onLocationClick={handleLocationClick} />
                </div>
                <div className="relative min-h-[45svh] overflow-hidden sm:min-h-[55svh] c_image:min-h-[calc(100svh-4rem)]">
                    <CustomImage 
                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]" 
                        src={ChurchImage} 
                        alt={"교회 메인 이미지"} 
                        gradation="tl"
                    />
                </div>
            </section>
        </>
    )
}

export default MainElements;