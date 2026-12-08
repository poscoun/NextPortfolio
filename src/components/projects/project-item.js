import Image from "next/legacy/image";

export default function ProjectItem({data}) {

    const title = data.properties.Name.title[0].plain_text
    const github = data.properties.Github?.rich_text[0]?.href
    const desc = data.properties.Description?.rich_text[0]?.plain_text ?? ''
    // 업로드 커버(file)와 링크 커버(external) 모두 지원. 링크 커버 호스트는 next.config.js images.domains에 등록 필요
    const imgSrc = data.cover?.file?.url ?? data.cover?.external?.url
    const tags = data.properties.Tags?.multi_select ?? []
    const start = data.properties.Date?.date?.start
    const end = data.properties.Date?.date?.end ?? start
    const url = data.properties.URL?.rich_text[0]?.plain_text

    const calculatedPeriod = (start, end) => {
        const startDateStringArray = start.split('-');
        const endDateStringArray = end.split('-');

        var startDate = new Date(startDateStringArray[0], startDateStringArray[1], startDateStringArray[2]);
        var endDate = new Date(endDateStringArray[0], endDateStringArray[1], endDateStringArray[2]);

        console.log(`startDate: ${startDate}`)
        console.log(`endDate: ${endDate}`)

        const diffInMs = Math.abs(endDate - startDate);
        const result = diffInMs / (1000 * 60 * 60 * 24);

        console.log(`기간 : ${result}`)
        return result;
    };

    const handleCardClick = () => {
        if (url) window.open(url, '_blank', 'noopener,noreferrer')
    }

    return (
        <div
            className={`project-card${url ? ' cursor-pointer' : ''}`}
            onClick={handleCardClick}
        >

            {imgSrc && (
                <Image
                    className="rounded-t-xl"
                    src={imgSrc}
                    alt="cover image"
                    width="100%"
                    height="50%"
                    layout="responsive"
                    objectFit="cover"
                    quality={100}
                />
            )}

            <div className="p-4 flex flex-col">
                <h1 className="text-2xl font-bold">{title}</h1>
                <h3 className="mt-4 text-xl">{desc}</h3>
                {github && <a href={github} onClick={(e) => e.stopPropagation()}>깃허브 바로가기</a>}
                {/* <a href={youtube}>유튜브 시연영상 보러가기</a> */}
                {start && (
                    <p className="my-1 ">
                        작업기간 : {start} ~ {end} ({calculatedPeriod(start, end)}일)
                    </p>
                )}
                <div className="flex items-start mt-2">
                    {tags.map((aTag) => (
                        <h1 className="px-2 py-1 mr-2 rounded-md bg-sky-200 dark:bg-sky-700 w-30" key={aTag.id}>{aTag.name}</h1>
                    ))}
                </div>

            </div>

        </div>
    );
}