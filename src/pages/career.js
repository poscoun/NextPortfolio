import Head from 'next/head'
import Layout from '@/components/layout'
import NotionBlockRenderer from '@/components/about-me/notion-block-renderer'
import { getPageBlocks } from '@/lib/notion'
import { CAREER_PAGE_ID } from '@/config'

export default function Career({ careerBlocks }) {
  return (
    <Layout>
      <Head>
        <title>전진영 | 경력기술서</title>
        <meta name="description" content="개발자 전진영 경력기술서" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* 페이지 헤더 */}
      <div className="bg-gradient-to-br from-indigo-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-4xl mx-auto px-6 py-14">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-xs font-semibold tracking-widest text-indigo-500 uppercase">Career</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">경력기술서</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">참여한 프로젝트와 담당 업무를 정리했습니다.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="bg-white dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm p-8">
          {careerBlocks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <span className="text-4xl mb-3">📄</span>
              <p className="text-sm">콘텐츠를 불러올 수 없습니다.</p>
            </div>
          ) : (
            <NotionBlockRenderer blocks={careerBlocks} />
          )}
        </div>
      </div>
    </Layout>
  )
}

export async function getServerSideProps() {
  const careerBlocks = await getPageBlocks(CAREER_PAGE_ID)

  return {
    props: { careerBlocks },
  }
}
