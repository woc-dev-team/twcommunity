import { VideoEmbedProps } from "../../entities/interface";

// 유튜브 일반 URL을 iframe용 Embed URL로 자동 변환하는 헬퍼 함수
const formatToEmbedUrl = (originalUrl: string): string => {
    try {
        const url = new URL(originalUrl);

        // 1. 이미 embed URL 형태라면 그대로 반환
        if (url.pathname.startsWith('/embed/')) {
            return originalUrl;
        }

        // 2. 재생목록(playlist) URL인 경우 -> /embed/videoseries 로 변환
        const listId = url.searchParams.get('list');
        if (listId) {
            const params = new URLSearchParams(url.search);
            return `https://www.youtube.com/embed/videoseries?${params.toString()}`;
        }

        // 3. 일반 단일 동영상(watch?v=) URL인 경우 -> /embed/VIDEO_ID 로 변환
        const videoId = url.searchParams.get('v');
        if (videoId) {
            const params = new URLSearchParams(url.search);
            params.delete('v');
            return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
        }

        return originalUrl;
    } catch {
        // 파싱 실패 시 원본 반환
        return originalUrl;
    }
};

const VideoEmbed = ({ url, className }: VideoEmbedProps) => {
    const embedUrl = formatToEmbedUrl(url);

    return (
        <div className={className}>
            <iframe 
                src={embedUrl}
                width="100%"
                height="100%"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                // HTTP 환경 및 교차 출처(Cross-Origin) 정책 대응을 위한 핵심 속성
                referrerPolicy="strict-origin-when-cross-origin" 
                style={{ borderRadius: '8px', border: 'none' }}
            />
        </div>
    );
};

export default VideoEmbed;