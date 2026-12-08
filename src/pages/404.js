import Head from "next/head"
import Link from "next/link"
import Layout from "@/components/layout"

export default function PageNotFound() {
    return (
        <Layout>
            <Head>
                <title>전진영 | 페이지를 찾을 수 없습니다</title>
            </Head>
            <section className="flex flex-col items-center justify-center min-h-[60vh] px-5 text-center">
                <p className="text-6xl font-bold text-indigo-500">404</p>
                <h1 className="mt-4 text-2xl font-bold">페이지를 찾을 수 없습니다.</h1>
                <p className="mt-2 text-sm">주소가 바뀌었거나 삭제된 페이지일 수 있습니다.</p>
                <div className="flex gap-3 mt-8">
                    <Link href="/" className="btn-project">홈으로</Link>
                    <Link href="/projects" className="card-link">프로젝트 보기</Link>
                </div>
            </section>
        </Layout>
    );
}
