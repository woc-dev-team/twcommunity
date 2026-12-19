import { useAtom } from "jotai";
import { mapData } from "../../entities/datas";
import { useEffect, useRef, useCallback, useState } from "react";
import { mapsOpenAtom, mapsLoadedAtom } from "../../entities/jotai";
import useBlog from "../NaverBlogs/useBlog";

interface NaverMapInstance {
    destroy: () => void;
    setSize: (size: unknown) => void;
}

declare global {
    interface Window {
        naver?: any;
        navermap_authFailure?: () => void;
        __initNaverMap?: () => void;
    }
}

const DISPLAY_IMAGE_WIDTH = 40;
const DISPLAY_IMAGE_HEIGHT = 40;
const CALLBACK_NAME = "__initNaverMap";

let naverMapScriptPromise: Promise<void> | null = null;

const getNaverMapKeyId = (): string => {
    return (
        import.meta.env.VITE_NAVER_MAP_KEY_ID ||
        import.meta.env.VITE_NAVER_MAP_CLIENT_ID ||
        import.meta.env.VITE_APP_NAVER_MAP_CLIENT_ID ||
        ""
    ).trim();
};

const loadNaverMapScript = (ncpKeyId: string): Promise<void> => {
    if (typeof window === "undefined" || typeof document === "undefined") {
        return Promise.reject(new Error("브라우저 환경이 아닙니다."));
    }

    if (window.naver?.maps) {
        return Promise.resolve();
    }

    if (naverMapScriptPromise) {
        return naverMapScriptPromise;
    }

    const src = `https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${encodeURIComponent(
        ncpKeyId
    )}&callback=${CALLBACK_NAME}`;

    naverMapScriptPromise = new Promise<void>((resolve, reject) => {
        window[CALLBACK_NAME] = () => {
            delete window[CALLBACK_NAME];
            resolve();
        };

        const handleError = (scriptEl: HTMLScriptElement) => {
            delete window[CALLBACK_NAME];
            scriptEl.remove();
            naverMapScriptPromise = null;
            reject(new Error("네이버 지도 스크립트를 불러오지 못했습니다."));
        };

        const existingScript = document.querySelector<HTMLScriptElement>(
            `script[src="${src}"]`
        );

        if (existingScript) {
            if (window.naver?.maps) {
                delete window[CALLBACK_NAME];
                resolve();
                return;
            }
            existingScript.addEventListener("error", () => handleError(existingScript), {
                once: true,
            });
            return;
        }

        const script = document.createElement("script");
        script.type = "text/javascript";
        script.src = src;
        script.async = true;
        script.addEventListener("error", () => handleError(script), { once: true });

        document.head.appendChild(script);
    });

    return naverMapScriptPromise;
};

const useMaps = (mapElementId: string) => {
    const [isMapLoaded, setMapLoaded] = useAtom(mapsLoadedAtom);
    const [isMapOpen, setIsMapOpen] = useAtom(mapsOpenAtom);
    const [mapError, setMapError] = useState<string | null>(null);
    const { active, setActive } = useBlog();

    const mapRef = useRef<NaverMapInstance | null>(null);
    const resizeObserverRef = useRef<ResizeObserver | null>(null);

    const initMap = useCallback(() => {
        if (typeof window === "undefined" || !window.naver?.maps) {
            return;
        }

        const container = document.getElementById(mapElementId);
        if (!container || mapRef.current) {
            return;
        }

        const mapOptions = {
            center: new window.naver.maps.LatLng(mapData.latitude, mapData.longitude),
            zoom: 18,
            zoomControl: false,
            mapTypeId: window.naver.maps.MapTypeId.NORMAL,
        };

        const map: NaverMapInstance = new window.naver.maps.Map(container, mapOptions);
        mapRef.current = map;

        // 컨테이너 크기 변경 시 문서 안내대로 setSize로 지도 크기 동기화
        if (typeof ResizeObserver !== "undefined") {
            resizeObserverRef.current?.disconnect();
            resizeObserverRef.current = new ResizeObserver((entries) => {
                const entry = entries[0];
                if (!entry || !mapRef.current || !window.naver?.maps) return;
                const { width, height } = entry.contentRect;
                if (width > 0 && height > 0) {
                    mapRef.current.setSize(new window.naver.maps.Size(width, height));
                }
            });
            resizeObserverRef.current.observe(container);
        }

        const marker = new window.naver.maps.Marker({
            position: new window.naver.maps.LatLng(mapData.latitude, mapData.longitude),
            map,
            title: "더워드교회",
            icon: {
                url: "/twc_location_mark.png",
                origin: new window.naver.maps.Point(0, 0),
                anchor: new window.naver.maps.Point(16, 32),
                scaledSize: new window.naver.maps.Size(
                    DISPLAY_IMAGE_WIDTH,
                    DISPLAY_IMAGE_HEIGHT
                ),
            },
        });

        const infoWindow = new window.naver.maps.InfoWindow({
            content: `
                <div class="info-window-simple">
                    <p class="title">더워드교회</p>
                    <a href="https://map.naver.com/p/search/%EB%8D%94%EC%9B%8C%EB%93%9C%EA%B5%90%ED%9A%8C?c=15.00,0,0,0,dh" target="_blank" rel="noopener noreferrer" class="address">서울특별시 노원구 섬밭로 30</a>
                </div>
            `,
            borderWidth: 0,
            backgroundColor: "transparent",
            disableAnchor: true,
        });

        window.naver.maps.Event.addListener(marker, "click", () => {
            if (infoWindow.getMap()) {
                infoWindow.close();
            } else {
                infoWindow.open(map, marker);
            }
        });

        infoWindow.open(map, marker);
        setMapError(null);
        setMapLoaded(true);
    }, [mapElementId, setMapLoaded]);

    useEffect(() => {
        let isCancelled = false;
        let hasAuthFailed = false;

        // Open API 인증 실패 시 호출되는 전역 함수 등록
        window.navermap_authFailure = () => {
            hasAuthFailed = true;
            if (!isCancelled) {
                setMapLoaded(false);
                setMapError(
                    "네이버 지도 인증에 실패했습니다. ncpKeyId와 Web 서비스 URL을 확인해 주세요."
                );
            }
        };

        const timeoutId = setTimeout(() => {
            if (isCancelled) return;

            const naverKeyId = getNaverMapKeyId();

            if (window.naver?.maps) {
                if (!hasAuthFailed) initMap();
                return;
            }

            if (!naverKeyId) {
                setMapLoaded(false);
                setMapError("네이버 지도 Client ID(ncpKeyId) 환경 변수가 설정되지 않았습니다.");
                return;
            }

            loadNaverMapScript(naverKeyId)
                .then(() => {
                    if (!isCancelled && !hasAuthFailed) {
                        initMap();
                    }
                })
                .catch((error: unknown) => {
                    if (!isCancelled) {
                        const message =
                            error instanceof Error
                                ? error.message
                                : "네이버 지도 스크립트를 불러오지 못했습니다.";
                        setMapLoaded(false);
                        setMapError(message);
                    }
                });
        }, active === null ? 0 : 200);

        return () => {
            isCancelled = true;
            clearTimeout(timeoutId);
            resizeObserverRef.current?.disconnect();
            resizeObserverRef.current = null;
            if (mapRef.current) {
                mapRef.current.destroy();
                mapRef.current = null;
            }
            window.navermap_authFailure = undefined;
            setMapLoaded(false);
        };
    }, [active, initMap, setMapLoaded]);

    return {
        isMapLoaded,
        mapError,
        setIsMapOpen,
        isMapOpen,
        setActiveMaps: (index: number | null) => setActive(index),
    };
};

export default useMaps;