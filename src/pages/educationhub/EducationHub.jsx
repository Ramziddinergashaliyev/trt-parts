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

const hideBroken = (e) => (e.currentTarget.style.display = 'none')

const EducationHub = () => {
    const { i18n } = useTranslation()
    const isRu = i18n?.language?.startsWith('ru')
    const { hero, heroTitle, heading, intro, categories } = isRu ? educationData : educationDataEN

    useEffect(() => {
        window.scrollTo({ top: 0 })
    }, [])

    return (
        <main className="hub">
            <img className="hub-cover" src={hero} alt="" onError={hideBroken} />

            <div className="container">
                <header className="hub-head">
                    {/* <h1>{heroTitle}</h1> */}
                    <div>
                        <h2>{heading}</h2>
                        <p>{intro}</p>
                    </div>
                </header>

                <section className="hub-list">
                    {categories?.map((category) => (
                        <Link key={category.id} to={`/education/${category.id}`} className="hub-row">
                            <div className="hub-row__media">
                                <img src={category.image} alt="" loading="lazy" onError={hideBroken} />
                            </div>

                            <div className="hub-row__text">
                                <h3>{category.title}</h3>
                                <p>{category.text}</p>
                            </div>

                            <span className="hub-row__go" title={isRu ? 'Подробнее' : 'Read more'}>
                                <ArrowIcon />
                            </span>
                        </Link>
                    ))}
                </section>
            </div>
        </main>
    )
}

export default EducationHub