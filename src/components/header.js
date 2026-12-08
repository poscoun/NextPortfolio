import Link from "next/link"
import { useRouter } from "next/router"
import DarkModeToggleButton from "./dark-mode-toggle-button"

const NAV_ITEMS = [
    { href: "/", label: "홈" },
    { href: "/projects", label: "프로젝트" },
    { href: "/about-me", label: "자기소개" },
]

export default function Header() {
    const { pathname } = useRouter()

    return (
        <header className="md:sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:bg-slate-800/80 dark:border-slate-700">
            <div className="container mx-auto flex flex-wrap items-center px-5 py-3">

                <Link href="/" className="flex items-center text-slate-900 dark:text-white hover:text-slate-900">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-9 h-9 text-white p-2 bg-indigo-500 rounded-full" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                    </svg>
                    <span className="ml-3 text-lg font-bold">개발자 전진영</span>
                </Link>

                <nav className="order-last w-full mt-2 flex items-center justify-center gap-1 text-sm sm:text-base md:order-none md:w-auto md:mt-0 md:ml-auto">
                    {NAV_ITEMS.map(({ href, label }) => {
                        const active = pathname === href
                        return (
                            <Link
                                key={href}
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={`whitespace-nowrap px-2 sm:px-3 py-1.5 rounded-md transition-colors ${
                                    active
                                        ? "text-indigo-600 font-bold bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-900/40"
                                        : "hover:text-slate-900 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-700"
                                }`}
                            >
                                {label}
                            </Link>
                        )
                    })}

                    <a
                        href="https://open.kakao.com/o/sQmxOm1e"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="whitespace-nowrap px-2 sm:px-3 py-1.5 rounded-md hover:text-slate-900 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-700"
                    >
                        연락하기
                    </a>
                </nav>

                <div className="ml-auto md:ml-3">
                    <DarkModeToggleButton/>
                </div>
            </div>
        </header>
    )
}
