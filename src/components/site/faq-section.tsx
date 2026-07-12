'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQSectionProps {
  faqs: Array<{ id: string; question: string; answer: string; order: number }>
  title: string
  subtitle: string
}

export function FAQSection({ faqs, title, subtitle }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  if (!faqs.length) return null

  const sortedFaqs = [...faqs].sort((a, b) => a.order - b.order)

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
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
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

        {/* FAQ list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {sortedFaqs.map((faq, i) => {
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
      </div>
    </section>
  )
}
