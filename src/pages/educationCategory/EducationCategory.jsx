// import React, { useEffect } from 'react'
// import { Link, Navigate, useParams } from 'react-router-dom'
// import './educationCategory.scss'
// import { getCategory, getCategoryEN } from '../../static'
// import { useTranslation } from 'react-i18next'

// const ArrowIcon = () => (
//     <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
//         <path
//             d="M5 12h14m0 0-6-6m6 6-6 6"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//         />
//     </svg>
// )

// const EducationCategory = () => {
//     const { t, i18n } = useTranslation()
//     const categoryBox = i18n?.language === 'ru' ? getCategory : getCategoryEN
//     const { categoryId } = useParams()
//     const category = categoryBox(categoryId)

//     useEffect(() => {
//         window.scrollTo({ top: 0 })
//     }, [categoryId])

//     if (!category) return <Navigate to="/education" replace />

//     const { hero, heroTitle, title, intro, articles } = category

//     return (
//         <main className="edu-shell">
//             <div key={categoryId}>
//                 <section className="edu-hero">
//                     <img
//                         className="edu-hero__img"
//                         src={hero}
//                         alt=""
//                         onError={(e) => (e.currentTarget.style.display = 'none')}
//                     />

//                     <div className="container edu-hero__inner">
//                         <div className="edu-hero__tab">
//                             <h1>{heroTitle || title}</h1>
//                         </div>
//                     </div>
//                 </section>

//                 <div className="container">
//                     <p className="edu-category__intro">{intro}</p>

//                     <section
//                         className="edu-grid"
//                         style={{ '--cols': Math.min(articles.length, 4) }}
//                     >
//                         {articles.map((article, index) => (
//                             <Link
//                                 key={article.id}
//                                 to={`/education/${categoryId}/${article.id}`}
//                                 className="edu-card"
//                                 style={{ '--i': index }}
//                             >
//                                 <div className="edu-card__media">
//                                     <img
//                                         src={article.image}
//                                         alt=""
//                                         loading="lazy"
//                                         onError={(e) => (e.currentTarget.style.display = 'none')}
//                                     />
//                                 </div>
//                                 <div className="edu-card__body">
//                                     <h3 className="edu-card__title">{article.title}</h3>
//                                     <p className="edu-card__text">{article.text}</p>
//                                     <span className="edu-card__link">
//                                         <span className="edu-card__link-label">Read more</span>
//                                         <span className="edu-card__arrow">
//                                             <ArrowIcon />
//                                         </span>
//                                     </span>
//                                 </div>
//                             </Link>
//                         ))}
//                     </section>
//                 </div>
//             </div>
//         </main>
//     )
// }

// export default EducationCategory

import React, { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getCategory, getCategoryEN } from '../../static'
import './educationCategory.scss'

const EducationCategory = () => {
    const { i18n } = useTranslation()
    const isRu = i18n?.language === 'ru'
    const { categoryId } = useParams()
    const category = (isRu ? getCategory : getCategoryEN)(categoryId)

    useEffect(() => {
        window.scrollTo({ top: 0 })
    }, [categoryId])

    if (!category) return <Navigate to="/education" replace />

    const { hero, heroTitle, title, intro, articles } = category

    return (
        <main className="kc-page" key={categoryId}>
            <div className="kc-wrap container">
                {articles.map((article, index) => (
                    <section key={`${article.id}-${index}`} className="kc-row">
                        <div className="kc-row__info">
                            <h2 className="kc-row__title">{article.title}</h2>
                            <p className="kc-row__lead">{article.text}</p>

                            {article.content?.map((paragraph, i) => (
                                <p key={i} className="kc-row__text">{paragraph}</p>
                            ))}

                            <Link
                                className="kc-row__link"
                                to={`/education/${categoryId}/${article.id}`}
                            >
                                {isRu ? 'Читать далее' : 'Read more'} →
                            </Link>
                        </div>

                        <img
                            className="kc-row__image"
                            src={article.image}
                            alt={article.title}
                            loading="lazy"
                        />
                    </section>
                ))}
            </div>
        </main>
    )
}

export default EducationCategory