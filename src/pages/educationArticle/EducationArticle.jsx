import React, { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import './educationArticle.scss'
import { getArticle, getArticleEN } from '../../static'
import { useTranslation } from 'react-i18next'

const ChevronIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
            d="m6 9 6 6 6-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

const Separator = () => (
    <span className="edu-breadcrumb__sep" aria-hidden="true">›</span>
)

const isExternal = (url) => /^https?:\/\//i.test(url)

const TableCell = ({ cell }) => {
    if (cell && typeof cell === 'object' && cell.to) {
        if (isExternal(cell.to)) {
            return (
                <a
                    className="edu-table__link"
                    href={cell.to}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {cell.text}
                </a>
            )
        }

        return (
            <Link className="edu-table__link" to={cell.to}>
                {cell.text}
            </Link>
        )
    }

    return cell
}

const CatalogueTable = ({ table }) => (
    <div className="edu-table-block">
        <p className="edu-article__text">
            {table.intro}{' '}
            {table.linkTo &&
                (isExternal(table.linkTo) ? (
                    <a
                        className="edu-article__link"
                        href={table.linkTo}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {table.linkLabel}
                    </a>
                ) : (
                    <Link className="edu-article__link" to={table.linkTo}>
                        {table.linkLabel}
                    </Link>
                ))}
        </p>

        <div className="edu-table-wrap">
            <table className="edu-table">
                <thead>
                    <tr>
                        {table.columns.map((col) => (
                            <th key={col} scope="col">{col}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {table.rows.map((row, ri) => (
                        <tr key={ri}>
                            {row.map((cell, ci) => (
                                <td key={ci} data-label={table.columns[ci]}>
                                    <TableCell cell={cell} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {table.note && <p className="edu-article__text">{table.note}</p>}
    </div>
)

const EducationArticle = () => {
    const { t, i18n } = useTranslation()
    const articleBox = i18n?.language === "ru" ? getArticle : getArticleEN
    const { categoryId, articleId } = useParams()
    const found = articleBox(categoryId, articleId)
    const [openKey, setOpenKey] = useState(null)

    useEffect(() => {
        window.scrollTo({ top: 0 })
        setOpenKey(null)
    }, [categoryId, articleId])

    if (!found) return <Navigate to="/education" replace />

    const { category, article } = found
    const categoryLabel = category.crumb || category.title

    return (
        <main className="edu-shell">
            <div className="container" key={`${categoryId}/${articleId}`}>
                <nav className="edu-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link>
                    <Separator />
                    <Link to="/education">Education</Link>
                    <Separator />
                    <Link to={`/education/${category.id}`}>{categoryLabel}</Link>
                    <Separator />
                    <span aria-current="page">{article.title}</span>
                </nav>

                <h1 className="edu-article__title">{article.title}</h1>

                {article.text && <p className="edu-article__intro">{article.text}</p>}

                {article.content?.map((paragraph, i) => (
                    <p className="edu-article__text" key={i}>{paragraph}</p>
                ))}

                {article.sections?.map((section, si) => (
                    <section className="edu-article__section" key={section.title}>
                        <h2 className="edu-article__section-title">{section.title}</h2>

                        {section.table && <CatalogueTable table={section.table} />}

                        {section.faqs && (
                            <div className="edu-article__faqs">
                                {section.faqs.map((faq, fi) => {
                                    const key = `${si}-${fi}`
                                    const isOpen = openKey === key

                                    return (
                                        <div
                                            key={key}
                                            className={`edu-faq${isOpen ? ' is-open' : ''}`}
                                            style={{ '--i': fi }}
                                        >
                                            <button
                                                type="button"
                                                className="edu-faq__head"
                                                aria-expanded={isOpen}
                                                aria-controls={`faq-${key}`}
                                                onClick={() => setOpenKey(isOpen ? null : key)}
                                            >
                                                <span>{faq.question}</span>
                                                <span className="edu-faq__icon"><ChevronIcon /></span>
                                            </button>

                                            <div className="edu-faq__panel" id={`faq-${key}`} role="region">
                                                <div className="edu-faq__inner">
                                                    <p>{faq.answer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                    </section>
                ))}

                <Link className="edu-article__back" to={`/education/${category.id}`}>
                    <span aria-hidden="true">←</span> Back to {categoryLabel}
                </Link>
            </div>
        </main>
    )
}

export default EducationArticle