// import React, { useEffect } from 'react'

// import { Link, Navigate, useParams } from 'react-router-dom'
// import { useTranslation } from 'react-i18next'
// import { getCategory, getCategoryEN } from '../../static'
// import './educationCategory.scss'

// const EducationCategory = () => {
//     const { i18n } = useTranslation()
//     const isRu = i18n?.language === 'ru'
//     const { categoryId } = useParams()
//     const category = (isRu ? getCategory : getCategoryEN)(categoryId)

//     useEffect(() => {
//         window.scrollTo({ top: 0 })
//     }, [categoryId])

//     if (!category) return <Navigate to="/education" replace />

//     const { hero, heroTitle, title, intro, articles } = category

//     return (
//         <main className="kc-page" key={categoryId}>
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

//                         <img
//                             className="kc-row__image"
//                             src={article.image}
//                             alt={article.title}
//                             loading="lazy"
//                         />
//                     </section>
//                 ))}
//             </div>
//         </main>
//     )
// }

// export default EducationCategory

import React, { useEffect, useRef } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getCategory, getCategoryEN } from '../../static'
import './educationCategory.scss'

const EducationCategory = () => {
    const { i18n } = useTranslation()
    const isRu = i18n?.language === 'ru'
    const { categoryId } = useParams()
    const category = (isRu ? getCategory : getCategoryEN)(categoryId)
    const pageRef = useRef(null)

    useEffect(() => {
        window.scrollTo({ top: 0 })
    }, [categoryId])

    // Bo'lim ekranga kirganda animatsiyani ishga tushiradi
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

    const { articles } = category

    return (
        <main className="kc-page" key={categoryId} ref={pageRef}>
            <div className="kc-wrap container">
                {articles.map((article, index) => (
                    <section key={`${article.id}-${index}`} className="kc-row">
                        <div className="kc-row__info">
                            <h2 className="kc-row__title">{article.title}</h2>
                            <p className="kc-row__lead">{article.text}</p>

                            {article.content?.map((paragraph, i) => (
                                <p key={i} className="kc-row__text">{paragraph}</p>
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