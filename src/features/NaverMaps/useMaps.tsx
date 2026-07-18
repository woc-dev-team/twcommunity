import { useAtom } from "jotai";
import { mapData } from "../../entities/datas";
import { useEffect, useRef, useCallback } from "react";
import { mapsOpenAtom, mapsLoadedAtom } from "../../entities/jotai";
import useBlog from "../NaverBlogs/useBlog";

// --- 이미지 및 지도 설정 상수 ---
const DISPLAY_IMAGE_WIDTH = 40;
const DISPLAY_IMAGE_HEIGHT = 40;

const getNaverMapClientId = () => {
    const clientId = import.meta.env.VITE_NAVER_MAP_CLIENT_ID || import.meta.env.VITE_APP_NAVER_MAP_CLIENT_ID;
    return clientId || "";
};

const loadScript = (src: string, onLoaded: () => void) => {
    if (typeof document === "undefined") return;

    const existingScript = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existingScript) {
        if (existingScript.dataset.loaded === "true") {
            onLoaded();
        } else {
            existingScript.addEventListener("load", onLoaded, { once: true });
        }
        return;
    }

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = src;
    script.async = true;
    script.onload = () => {
        script.dataset.loaded = "true";
        onLoaded();
    };
    script.onerror = () => {
        console.error("네이버 지도 스크립트를 불러오지 못했습니다.");
    };
    document.head.appendChild(script);
};

// --- 개선된 useMaps 훅 ---
const useMaps = (mapElementId: string) => {
    const [isMapLoaded, setMapLoaded] = useAtom(mapsLoadedAtom);
    const [isMapOpen, setIsMapOpen] = useAtom(mapsOpenAtom);
    const { active, setActive } = useBlog();

    // 2. 전역 변수 대신 useRef로 map 인스턴스를 관리
    const mapRef = useRef<naver.maps.Map | null>(null);

    // 3. useCallback으로 불필요한 함수 재생성을 방지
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

        const map = new window.naver.maps.Map(mapElementId, mapOptions);
        mapRef.current = map;

        const marker = new window.naver.maps.Marker({
            position: new window.naver.maps.LatLng(mapData.latitude, mapData.longitude),
            map,
            title: "더워드교회",
            icon: {
                url: "/twc_location_mark.png",
                origin: new window.naver.maps.Point(0, 0),
                anchor: new window.naver.maps.Point(16, 32),
                scaledSize: new window.naver.maps.Size(DISPLAY_IMAGE_WIDTH, DISPLAY_IMAGE_HEIGHT),
            },
        });

        const infoWindow = new window.naver.maps.InfoWindow({
            content: `
                <div class="info-window-simple">
                    <p class="title">더워드교회</p>
                    <a href="https://map.naver.com/p/search/%EB%8D%94%EC%9B%8C%EB%93%9C%EA%B5%90%ED%9A%8C?c=15.00,0,0,0,dh" target="_blank" class="address">서울특별시 노원구 섬밭로 30</a>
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
        setMapLoaded(true);
    }, [mapElementId, setMapLoaded]);

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            const naverClientId = getNaverMapClientId();
            if (window.naver?.maps) {
                initMap();
            } else if (naverClientId) {
                loadScript(
                    `https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${naverClientId}`,
                    initMap
                );
            } else {
                console.warn("네이버 지도 클라이언트 ID가 설정되지 않아 지도를 초기화하지 못했습니다.");
            }
        }, active === null ? 0 : 200);

        return () => {
            clearTimeout(timeoutId);
            if (mapRef.current) {
                mapRef.current.destroy();
                mapRef.current = null;
            }
        };
    }, [active, initMap]);
    
    return { 
        isMapLoaded,
        setIsMapOpen,
        isMapOpen,
        setActiveMaps: (index: number | null) => setActive(index),
    };
}

export default useMaps;