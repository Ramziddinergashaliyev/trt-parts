// import React, { useEffect, useRef } from 'react'
// import { Navigate, useParams } from 'react-router-dom'
// import { useTranslation } from 'react-i18next'
// import { getCategory, getCategoryEN } from '../../static'
// import './educationCategory.scss'

// const EducationCategory = () => {
//     const { i18n } = useTranslation()
//     const isRu = i18n?.language === 'ru'
//     const { categoryId } = useParams()
//     const category = (isRu ? getCategory : getCategoryEN)(categoryId)
//     const pageRef = useRef(null)

//     useEffect(() => {
//         window.scrollTo({ top: 0 })
//     }, [categoryId])

//     useEffect(() => {
//         const rows = pageRef.current?.querySelectorAll('.kc-row')
//         if (!rows) return

//         const observer = new IntersectionObserver(
//             (entries) => {
//                 entries.forEach((entry) => {
//                     if (!entry.isIntersecting) return
//                     entry.target.classList.add('is-visible')
//                     observer.unobserve(entry.target)
//                 })
//             },
//             { rootMargin: '0px 0px -10% 0px' }
//         )

//         rows.forEach((row) => observer.observe(row))
//         return () => observer.disconnect()
//     }, [categoryId, isRu])

//     if (!category) return <Navigate to="/education" replace />

//     const { articles } = category

//     return (
//         <main className="kc-page" key={categoryId} ref={pageRef}>
//             <div className="kc-wrap container">
//                 {articles.map((article, index) => (
//                     <section key={`${article.id}-${index}`} className="kc-row">
//                         <div className="kc-row__info">
//                             <h2 className="kc-row__title">{article.title}</h2>
//                             <p className="kc-row__lead">{article.text}</p>

//                             {article.content?.map((paragraph, i) => (
//                                 <p key={i} className="kc-row__text">{paragraph}</p>
//                             ))}
//                         </div>

//                         <figure className="kc-row__media">
//                             <img
//                                 className="kc-row__image"
//                                 src={article.image}
//                                 alt={article.title}
//                                 loading="lazy"
//                             />
//                         </figure>
//                     </section>
//                 ))}
//             </div>
//         </main>
//     )
// }

// export default EducationCategory

import React, { Fragment, useEffect, useRef } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getCategory, getCategoryEN } from '../../static'
import './educationCategory.scss'

const ArticleTable = ({ table }) => (
    <div className="kc-table">
        <table>
            <thead>
                <tr>
                    {table.head.map((cell) => <th key={cell}>{cell}</th>)}
                </tr>
            </thead>
            <tbody>
                {table.rows.map((row) => (
                    <tr key={row[0]}>
                        {row.map((cell, i) => <td key={i}>{cell}</td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
)

const EducationCategory = () => {
    const { i18n } = useTranslation()
    const isRu = i18n?.language === 'ru'
    const { categoryId } = useParams()
    const category = (isRu ? getCategory : getCategoryEN)(categoryId)
    const pageRef = useRef(null)

    useEffect(() => {
        window.scrollTo({ top: 0 })
    }, [categoryId])

    useEffect(() => {
        const rows = pageRef.current?.querySelectorAll('.kc-row')
        if (!rows) return

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return
                    entry.target.classList.add('is-visible')
                    observer.unobserve(entry.target)
                })
            },
            { rootMargin: '0px 0px -10% 0px' }
        )

        rows.forEach((row) => observer.observe(row))
        return () => observer.disconnect()
    }, [categoryId, isRu])

    if (!category) return <Navigate to="/education" replace />

    const { articles, title, number = 1 } = category

    return (
        <main className="kc-page" key={categoryId} ref={pageRef}>
            <div className="kc-wrap container">
                {articles.map((article, index) => (
                    <section key={`${article.id}-${index}`} className="kc-row">
                        <div className="kc-row__info">
                            <div className="kc-row__crumb">
                                <span>KNOWLEDGE CENTER</span>
                                <span>/</span>
                                <span>{title}</span>
                                <span>/</span>
                                <span>{number}.{index + 1}</span>
                            </div>
                            <h2 className="kc-row__title">{article.title}</h2>
                            <p className="kc-row__lead">{article.text}</p>

                            {article.content?.map((block, i) => (
                                <Fragment key={i}>
                                    {block.list ? (
                                        <ul className="kc-row__list">
                                            {block.list.map((item) => <li key={item}>{item}</li>)}
                                        </ul>
                                    ) : (
                                        <p className="kc-row__text">{block}</p>
                                    )}
                                    {article.table?.after === i + 1 && (
                                        <ArticleTable table={article.table} />
                                    )}
                                </Fragment>
                            ))}
                        </div>

                        <figure className="kc-row__media">
                            <img
                                className="kc-row__image"
                                src={article.image}
                                alt={article.title}
                                loading="lazy"
                            />
                        </figure>
                    </section>
                ))}
            </div>
        </main>
    )
}

export default EducationCategory