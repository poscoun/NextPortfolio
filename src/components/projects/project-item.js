import Image from "next/legacy/image";

const DAY_MS = 1000 * 60 * 60 * 24;

// 'YYYY-MM-DD' 두 날짜 사이 일수 (UTC 기준으로 계산해 시간대·월 오프셋 영향 없음)
function calculatePeriod(start, end) {
    const diff = Date.parse(end) - Date.parse(start);
    return Number.isNaN(diff) ? null : Math.round(Math.abs(diff) / DAY_MS);
}

function formatDate(date) {
    return date?.replaceAll('-', '.');
}

export default function ProjectItem({ data }) {

    const title = data.properties.Name?.title[0]?.plain_text ?? '제목 없음'
    const github = data.properties.Github?.rich_text[0]?.href
    const desc = data.properties.Description?.rich_text[0]?.plain_text ?? ''
    // 업로드 커버(file)와 링크 커버(external) 모두 지원. 링크 커버 호스트는 next.config.js images.domains에 등록 필요
    const imgSrc = data.cover?.file?.url ?? data.cover?.external?.url
    const tags = data.properties.Tags?.multi_select ?? []
    const start = data.properties.Date?.date?.start
    const end = data.properties.Date?.date?.end ?? start
    const url = data.properties.URL?.rich_text[0]?.plain_text

    const period = start ? calculatePeriod(start, end) : null

    const handleCardClick = () => {
        if (url) window.open(url, '_blank', 'noopener,noreferrer')
    }

    return (
        <article
            className={`project-card group${url ? ' cursor-pointer' : ''}`}
            onClick={handleCardClick}
        >
            <div className="overflow-hidden rounded-t-xl bg-slate-100 dark:bg-slate-700">
                {imgSrc ? (
                    <Image
                        className="transition-transform duration-300 group-hover:scale-105"
                        src={imgSrc}
                        alt={`${title} 대표 이미지`}
                        width={1200}
                        height={630}
                        layout="responsive"
                        objectFit="cover"
                        quality={90}
                    />
                ) : (
                    <div className="aspect-[1200/630] flex items-center justify-center text-4xl text-slate-300 dark:text-slate-500">
                        {title.charAt(0)}
                    </div>
                )}
            </div>

            <div className="flex flex-col flex-1 p-5">
                <h2 className="text-xl font-bold group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {title}
                </h2>
                {desc && <p className="mt-2 text-sm leading-relaxed">{desc}</p>}

                {tags.length > 0 && (
                    <ul className="flex flex-wrap gap-2 mt-4">
                        {tags.map((aTag) => (
                            <li
                                key={aTag.id}
                                className="px-2 py-0.5 text-xs rounded-md bg-sky-100 text-sky-800 dark:bg-sky-900/60 dark:text-sky-200"
                            >
                                {aTag.name}
                            </li>
                        ))}
                    </ul>
                )}

                {start && (
                    <p className="mt-4 text-xs">
                        작업기간 {formatDate(start)} ~ {formatDate(end)}
                        {period !== null && ` (${period}일)`}
                    </p>
                )}

                {(url || github) && (
                    <div className="flex gap-2 pt-4 mt-auto">
                        {url && (
                            <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="card-link card-link-primary"
                            >
                                사이트 보기 ↗
                            </a>
                        )}
                        {github && (
                            <a
                                href={github}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="card-link"
                            >
                                GitHub
                            </a>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}
