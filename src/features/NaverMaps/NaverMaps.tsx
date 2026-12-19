import useMaps from "./useMaps";
import { NaverMapsProps } from "../../entities/interface";

const NaverMaps = ({ className }: NaverMapsProps) => {
    const { isMapLoaded, mapError } = useMaps("map");

    return (
        <div className={`relative ${className ?? ""}`}>
            <div id="map" className="w-full h-full" />

            {mapError ? (
                <div className="map-error-message absolute inset-0 z-10 flex items-center justify-center p-4 font-bold font-sm text-center bg-white/90 dark:bg-neutral-900/90">
                    <p>{mapError}</p>
                </div>
            ) : !isMapLoaded ? (
                <div className="map-loading-spinner absolute inset-0 z-10 flex items-center justify-center font-bold font-sm text-center bg-white/80 dark:bg-neutral-900/80">
                    <p>Loading...</p>
                </div>
            ) : null}
        </div>
    );
};

export default NaverMaps;