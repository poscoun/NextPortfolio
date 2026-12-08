import Layout from "@/components/layout";
import { DATABASE_ID, TOKEN } from "@/config";
import Head from "next/head";
import ProjectItem from "@/components/projects/project-item";

export default function Projects({ projects }) {

    return (
        <Layout>
            <Head>
                <title>전진영 | 프로젝트</title>
                <meta name="description" content="직접 기획하고 개발한 프로젝트 목록" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <div className="max-w-6xl min-h-screen px-5 pt-10 pb-20 mx-auto">
                <header className="mb-10 text-center">
                    <span className="text-xs font-semibold tracking-widest text-indigo-500 uppercase">Projects</span>
                    <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
                        프로젝트 <span className="text-indigo-500">{projects.length}</span>
                    </h1>
                    <p className="mt-2 text-sm">최근 작업 순으로 정리했습니다. 카드를 누르면 실제 서비스로 이동합니다.</p>
                </header>

                {projects.length === 0 ? (
                    <p className="py-20 text-center">프로젝트를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.</p>
                ) : (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((aProject) => (
                            <ProjectItem key={aProject.id} data={aProject} />
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}

// 각 요청 때마다 Notion DB 조회 (Notion에서 수정하면 새로고침만으로 반영)
export async function getServerSideProps() {

    const options = {
        method: 'POST',
        headers: {
            'accept': 'application/json',
            'Notion-Version': '2022-02-22',
            'Content-Type': 'application/json',
            'authorization': `Bearer ${TOKEN}`
        },
        body: JSON.stringify({
            // 최근 작업이 위로 오도록 시작일 내림차순
            sorts: [{ property: "Date", direction: "descending" }],
            page_size: 100
        })
    };

    try {
        const res = await fetch(`https://api.notion.com/v1/databases/${DATABASE_ID}/query`, options)

        if (!res.ok) {
            console.error(`Notion API error: ${res.status} ${res.statusText}`)
            return { props: { projects: [] } }
        }

        const data = await res.json()
        return { props: { projects: data.results ?? [] } }
    } catch (err) {
        console.error('Notion projects query failed:', err)
        return { props: { projects: [] } }
    }
}
