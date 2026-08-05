'use client'

import { useState, useMemo } from 'react'
import { ChevronDown, Search, X } from 'lucide-react'

interface FAQSectionProps {
  faqs: Array<{ id: string; question: string; answer: string; order: number }>
  title: string
  subtitle: string
}

export function FAQSection({ faqs, title, subtitle }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [query, setQuery] = useState('')

  const sortedFaqs = useMemo(() => {
    return [...faqs].sort((a, b) => a.order - b.order)
  }, [faqs])

  // Filter FAQs by the search query — matches question OR answer, case-insensitive.
  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return sortedFaqs
    return sortedFaqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
    )
  }, [sortedFaqs, query])

  if (!faqs.length) return null

  return (
    <section
      id="faq"
      className="py-20"
      style={{
        backgroundColor: '#0d0b09',
        backgroundImage:
          'radial-gradient(ellipse at 50% 0%, rgba(212,160,86,0.08) 0%, rgba(13,11,9,0) 60%)',
      }}
    >
      <div
        className="mx-auto px-4 sm:px-6"
        style={{ maxWidth: '800px' }}
      >
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2
            style={{
              fontSize: 'clamp(28px, 5vw, 44px)',
              fontWeight: 700,
              lineHeight: 1.15,
              marginBottom: '12px',
              marginTop: 0,
              backgroundImage:
                'linear-gradient(90deg, #f5e6c8 0%, #d4a056 50%, #f5e6c8 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.01em',
            }}
          >
            {title}
          </h2>
          {subtitle ? (
            <p
              style={{
                color: '#a8a29e',
                fontSize: 'clamp(14px, 2.5vw, 16px)',
                lineHeight: 1.6,
                maxWidth: '600px',
                margin: '0 auto',
              }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>

        {/* Search bar — lets visitors quickly find the answer they need.
            Filters the FAQ list in real time as they type. */}
        <div style={{ position: 'relative', marginBottom: '24px' }}>
          <div
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <Search size={18} color="#d4a056" strokeWidth={2} />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              // Reset the open accordion when the filter changes so the user
              // sees fresh results without a stale open item.
              setOpenIndex(null)
            }}
            placeholder="Search questions..."
            aria-label="Search FAQs"
            style={{
              width: '100%',
              padding: '14px 48px 14px 48px',
              backgroundColor: '#1a1208',
              border: '1px solid rgba(212,160,86,0.3)',
              borderRadius: '14px',
              color: '#f5e6c8',
              fontSize: '15px',
              fontFamily: 'inherit',
              outline: 'none',
              transition: 'border-color 0.2s, box-shadow 0.2s',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212,160,86,0.6)'
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(212,160,86,0.12)'
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'rgba(212,160,86,0.3)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          />
          {/* Clear button — only shows when there's a query */}
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                background: 'rgba(212,160,86,0.15)',
                border: 'none',
                cursor: 'pointer',
                color: '#d4a056',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(212,160,86,0.25)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(212,160,86,0.15)'
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Result count — shown only when searching */}
        {query && (
          <p
            style={{
              color: '#a8a29e',
              fontSize: '13px',
              marginBottom: '12px',
              textAlign: 'center',
            }}
          >
            {filteredFaqs.length === 0
              ? 'No matching questions found'
              : `${filteredFaqs.length} ${filteredFaqs.length === 1 ? 'result' : 'results'} found`}
          </p>
        )}

        {/* FAQ list */}
        {filteredFaqs.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredFaqs.map((faq, i) => {
              const isOpen = openIndex === i
              return (
                <div
                  key={faq.id}
                  className="border border-[rgba(212,160,86,0.3)] hover:border-[rgba(212,160,86,0.5)] transition-[border-color] duration-200"
                  style={{
                    backgroundColor: '#1a1208',
                    borderRadius: '16px',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      width: '100%',
                      gap: '16px',
                      padding: '16px 20px',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <span
                      style={{
                        flex: 1,
                        color: '#f5e6c8',
                        fontWeight: 600,
                        fontSize: 'clamp(15px, 2.8vw, 17px)',
                        lineHeight: 1.4,
                      }}
                    >
                      {faq.question}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                      }}
                    >
                      <ChevronDown size={20} color="#d4a056" strokeWidth={2} />
                    </span>
                  </button>

                  {isOpen ? (
                    <div
                      style={{
                        maxHeight: '500px',
                        opacity: 1,
                        transition:
                          'max-height 0.35s ease, opacity 0.35s ease',
                        overflow: 'hidden',
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          padding: '0 20px 16px 20px',
                          color: '#d6d3d1',
                          lineHeight: 1.6,
                          fontSize: '15px',
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  ) : (
                    <div
                      style={{
                        maxHeight: 0,
                        opacity: 0,
                        transition:
                          'max-height 0.35s ease, opacity 0.35s ease',
                        overflow: 'hidden',
                      }}
                    >
                      <p
                        style={{
                          margin: 0,
                          padding: '0 20px 16px 20px',
                          color: '#d6d3d1',
                          lineHeight: 1.6,
                          fontSize: '15px',
                        }}
                      >
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          /* No results state — friendly message + clear button */
          <div
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              backgroundColor: '#1a1208',
              borderRadius: '16px',
              border: '1px dashed rgba(212,160,86,0.3)',
            }}
          >
            <p
              style={{
                color: '#a8a29e',
                fontSize: '15px',
                margin: '0 0 16px 0',
              }}
            >
              No questions match &quot;{query}&quot;
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              style={{
                padding: '8px 20px',
                borderRadius: '10px',
                border: '1px solid rgba(212,160,86,0.4)',
                backgroundColor: 'rgba(212,160,86,0.1)',
                color: '#f0c878',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
