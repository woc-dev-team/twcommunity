import { PopupModalProps } from "../../entities/interface";
 
const PopupModal = ({title, img, alt, close}: PopupModalProps) => {    
    return (
        <>
            {mobile && <div className="fixed inset-0 backdrop-blur-sm bg-black bg-opacity-50 z-40" onClick={handler}></div>}
            {mobile &&
                <div>
                    // 모바일
                </div>
            }
        </>
    );
}

export default PopupModal;