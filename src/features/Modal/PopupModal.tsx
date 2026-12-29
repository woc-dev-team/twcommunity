import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { PopupModalProps } from "../../entities/interface";

type Position = {
    x: number;
    y: number;
};

type ActiveDrag = {
    pointerId: number;
    offsetX: number;
    offsetY: number;
};

const getToday = () => {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
};

const clampPosition = (x: number, y: number, width: number, height: number): Position => ({
    x: Math.max(0, Math.min(x, window.innerWidth - width)),
    y: Math.max(0, Math.min(y, window.innerHeight - height)),
});

const PopupModal = ({ img, popupId, alt }: PopupModalProps) => {
    const storageKey = `popup-modal-dismissed-${popupId}`;
    const [isOpen, setIsOpen] = useState(() => localStorage.getItem(storageKey) !== getToday());
    const [position, setPosition] = useState<Position | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const activeDrag = useRef<ActiveDrag | null>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setIsOpen(false);
        };
        const handleResize = () => {
            if (window.innerWidth < 1105) {
                setPosition(null);
                return;
            }

            const modal = modalRef.current;
            if (!modal) return;
            setPosition((current) => current
                ? clampPosition(current.x, current.y, modal.offsetWidth, modal.offsetHeight)
                : current);
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const handleDragStart = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (window.innerWidth < 1105 || (event.pointerType === "mouse" && event.button !== 0)) return;
        if (event.target instanceof Element && event.target.closest("button")) return;

        const modal = modalRef.current;
        if (!modal) return;

        event.preventDefault();
        const bounds = modal.getBoundingClientRect();
        setPosition({ x: bounds.left, y: bounds.top });
        activeDrag.current = {
            pointerId: event.pointerId,
            offsetX: event.clientX - bounds.left,
            offsetY: event.clientY - bounds.top,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handleDragMove = (event: ReactPointerEvent<HTMLDivElement>) => {
        const drag = activeDrag.current;
        const modal = modalRef.current;
        if (!drag || drag.pointerId !== event.pointerId || !modal) return;

        setPosition(clampPosition(
            event.clientX - drag.offsetX,
            event.clientY - drag.offsetY,
            modal.offsetWidth,
            modal.offsetHeight,
        ));
    };

    const handleDragEnd = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (activeDrag.current?.pointerId !== event.pointerId) return;
        activeDrag.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
    };

    const closeForToday = () => {
        localStorage.setItem(storageKey, getToday());
        setIsOpen(false);
    };

    return (
        <>
            {isOpen && (
                <div className="pointer-events-none fixed inset-0 z-[60]">
                    <div className="pointer-events-auto absolute inset-0 bg-black/30 c_md:pointer-events-none c_md:bg-transparent" />
                    <div
                        ref={modalRef}
                        id={popupId}
                        role="dialog"
                        aria-modal="true"
                        aria-label={alt}
                        style={{
                            left: position ? `${position.x}px` : undefined,
                            top: position ? `${position.y}px` : undefined,
                        }}
                        className="pointer-events-auto absolute left-[15%] top-[15%] flex h-fit w-fit max-h-[70vh] max-w-[70vw] animate-[popup-rise_300ms_cubic-bezier(0.16,1,0.3,1)_both] flex-col overflow-hidden rounded-xl bg-white shadow-2xl motion-reduce:animate-none c_md:left-[3%] c_md:top-[6%] c_md:max-h-[85vh] c_md:max-w-[80vw]"
                    >
                        <div
                            onPointerDown={handleDragStart}
                            onPointerMove={handleDragMove}
                            onPointerUp={handleDragEnd}
                            onPointerCancel={handleDragEnd}
                            className="flex shrink-0 cursor-grab touch-none items-center justify-between border-b border-zinc-200 px-3 py-2 active:cursor-grabbing sm:px-4"
                        >
                            <span className="min-w-0 flex-1 truncate text-sm font-semibold text-zinc-800 sm:text-base">
                                {alt}
                            </span>
                        </div>
                        <a
                            href={img}
                            target={popupId}
                            aria-label={`${alt} (새 창으로 열기)`}
                            className="flex items-center justify-center"
                        >
                            <img
                                src={img}
                                alt={alt}
                                className="block h-auto w-auto max-h-[calc(70vh-8rem)] max-w-[70vw] object-contain c_md:max-h-[calc(80vh-8rem)] c_md:max-w-[80vw]"
                            />
                        </a>
                        <div className="flex shrink-0 justify-end gap-2 border-t border-zinc-200 p-3 sm:p-4">
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="rounded-md px-3 py-2 text-xs font-medium text-zinc-600 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 sm:text-sm"
                            >
                                닫기
                            </button>
                            <button
                                type="button"
                                onClick={closeForToday}
                                className="rounded-md bg-zinc-900 px-3 py-2 text-xs font-medium text-white hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 sm:text-sm"
                            >
                                오늘 하루 닫기
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default PopupModal;