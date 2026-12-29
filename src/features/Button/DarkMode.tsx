import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Moon, Sun } from "lucide-react";
import useDarkMode from "./useDarkMode";

type Position = {
    x: number;
    y: number;
};

type ActiveDrag = {
    pointerId: number;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
};

const clampPosition = (x: number, y: number, element: HTMLButtonElement): Position => ({
    x: Math.max(0, Math.min(x, window.innerWidth - element.offsetWidth)),
    y: Math.max(0, Math.min(y, window.innerHeight - element.offsetHeight)),
});

const DarkMode = () => {
    const { darkMode, clickDarkMode } = useDarkMode();
    const buttonRef = useRef<HTMLButtonElement>(null);
    const activeDrag = useRef<ActiveDrag | null>(null);
    const dragged = useRef(false);
    const [position, setPosition] = useState<Position | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const button = buttonRef.current;
            if (!button) return;
            setPosition((current) => current ? clampPosition(current.x, current.y, button) : current);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handlePointerDown = (event: ReactPointerEvent<HTMLButtonElement>) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;

        const button = event.currentTarget;
        const bounds = button.getBoundingClientRect();
        event.preventDefault();
        dragged.current = false;
        setPosition({ x: bounds.left, y: bounds.top });
        activeDrag.current = {
            pointerId: event.pointerId,
            offsetX: event.clientX - bounds.left,
            offsetY: event.clientY - bounds.top,
            startX: event.clientX,
            startY: event.clientY,
            moved: false,
        };
        button.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event: ReactPointerEvent<HTMLButtonElement>) => {
        const drag = activeDrag.current;
        if (!drag || drag.pointerId !== event.pointerId) return;

        if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 5) return;
        drag.moved = true;
        setIsDragging(true);
        setPosition(clampPosition(
            event.clientX - drag.offsetX,
            event.clientY - drag.offsetY,
            event.currentTarget,
        ));
    };

    const handlePointerEnd = (event: ReactPointerEvent<HTMLButtonElement>) => {
        const drag = activeDrag.current;
        if (!drag || drag.pointerId !== event.pointerId) return;

        activeDrag.current = null;
        dragged.current = drag.moved;
        setIsDragging(false);
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        if (drag.moved) {
            window.setTimeout(() => {
                dragged.current = false;
            }, 0);
        }
    };

    return (
        <button
            ref={buttonRef}
            onClick={() => {
                if (dragged.current) return;
                clickDarkMode();
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            aria-label={darkMode ? "라이트 모드로 전환" : "다크 모드로 전환"}
            style={{
                left: position ? `${position.x}px` : undefined,
                top: position ? `${position.y}px` : undefined,
                right: position ? "auto" : undefined,
                bottom: position ? "auto" : undefined,
                transform: isDragging ? "scale(1.12)" : "scale(1)",
                transition: isDragging
                    ? "transform 120ms ease-out"
                    : "transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
            className={`fixed bottom-6 right-6 z-50 touch-none select-none rounded-full bg-gray-200 p-3 shadow-lg transition-colors duration-300 hover:bg-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        >
            {darkMode ? <Sun className="h-6 w-6 text-yellow-500" /> : <Moon className="h-6 w-6 text-gray-700" />}
        </button>
    )
}

export default DarkMode;