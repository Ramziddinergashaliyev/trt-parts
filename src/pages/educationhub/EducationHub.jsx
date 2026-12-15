import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './educationHub.scss'
import { educationData, educationDataEN } from '../../static'
import { useTranslation } from 'react-i18next'

const ArrowIcon = () => (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
            d="M5 12h14m0 0-6-6m6 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

const EducationHub = () => {
    const { t, i18n } = useTranslation()
    const educationBox = i18n?.language === "ru" ? educationData : educationDataEN

    const { hero, heroTitle, heading, intro, categories } = educationBox

    useEffect(() => {
        window.scrollTo({ top: 0 })
    }, [])

    return (
        <main className="edu-shell">
            <section className="edu-hero">
                <img
                    className="edu-hero__img"
                    src={hero}
                    alt=""
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                />

                <div className="container edu-hero__inner">
                    <div className="edu-hero__tab">
                        <h1>{heroTitle}</h1>
                    </div>
                </div>
            </section>

            <div className="container">
                <section className="edu-hub__intro">
                    <h2>{heading}</h2>
                    <p>{intro}</p>
                </section>

                <section className="edu-grid" style={{ '--cols': 3 }}>
                    {categories?.map((category, index) => (
                        <Link
                            key={category.id}
                            to={`/education/${category.id}`}
                            className="edu-card"
                            style={{ '--i': index }}
                        >
                            <div className="edu-card__media">
                                <img
                                    src={category.image}
                                    alt=""
                                    loading="lazy"
                                    onError={(e) => (e.currentTarget.style.display = 'none')}
                                />
                            </div>
                            <div className="edu-card__body">
                                <h3 className="edu-card__title">{category.title}</h3>
                                <p className="edu-card__text">{category.text}</p>
                                <span className="edu-card__link">
                                    <span className="edu-card__link-label">Read more</span>
                                    <span className="edu-card__arrow">
                                        <ArrowIcon />
                                    </span>
                                </span>
                            </div>
                        </Link>
                    ))}
                </section>
            </div>
        </main>
    )
}

export default EducationHub