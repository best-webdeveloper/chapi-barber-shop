'use client'

import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { Download, Scissors } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LogoShowcaseProps {
  logo: string
  downloadText?: string
  caption?: string
}

interface FloatingScissor {
  id: number
  top: string
  left: string
  size: number
  delay: number
  duration: number
  rotateDuration: number
  color: string
}

const FLOATING_SCISSORS: FloatingScissor[] = [
  {
    id: 1,
    top: '12%',
    left: '8%',
    size: 44,
    delay: 0,
    duration: 7,
    rotateDuration: 24,
    color: '#f0c878',
  },
  {
    id: 2,
    top: '22%',
    left: '86%',
    size: 36,
    delay: 1.5,
    duration: 8,
    rotateDuration: 30,
    color: '#d4a056',
  },
  {
    id: 3,
    top: '70%',
    left: '6%',
    size: 52,
    delay: 0.8,
    duration: 9,
    rotateDuration: 28,
    color: '#e8c878',
  },
  {
    id: 4,
    top: '78%',
    left: '88%',
    size: 40,
    delay: 2.2,
    duration: 7.5,
    rotateDuration: 26,
    color: '#c8924a',
  },
  {
    id: 5,
    top: '45%',
    left: '3%',
    size: 28,
    delay: 3,
    duration: 6.5,
    rotateDuration: 22,
    color: '#f0c878',
  },
  {
    id: 6,
    top: '8%',
    left: '50%',
    size: 32,
    delay: 1.2,
    duration: 8.5,
    rotateDuration: 32,
    color: '#b8843a',
  },
  {
    id: 7,
    top: '60%',
    left: '94%',
    size: 30,
    delay: 2.5,
    duration: 7.2,
    rotateDuration: 27,
    color: '#e8c878',
  },
  {
    id: 8,
    top: '88%',
    left: '40%',
    size: 38,
    delay: 0.5,
    duration: 9.5,
    rotateDuration: 29,
    color: '#d4a056',
  },
]

export function LogoShowcase({ logo, downloadText, caption }: LogoShowcaseProps) {
  const handleDownload = useCallback(() => {
    const a = document.createElement('a')
    a.href = logo
    a.download = 'chapi-barber-shop-logo.png'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }, [logo])

  return (
    <section
      id="logo-showcase"
      className="relative min-h-[80vh] py-32 overflow-hidden flex flex-col items-center justify-center"
      style={{
        background:
          'radial-gradient(ellipse at 30% 20%, rgba(212,160,86,0.15) 0%, transparent 45%), radial-gradient(ellipse at 70% 80%, rgba(184,132,58,0.13) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(232,200,120,0.06) 0%, transparent 60%), #050403',
      }}
    >
      {/* ===== POWERFUL MULTI-COLORED GLOW BLOBS ===== */}
      <motion.div
        aria-hidden
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.4, 0.7, 0.4],
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[5%] left-[10%] h-[500px] w-[500px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(240,200,120,0.45), transparent 70%)',
          filter: 'blur(90px)',
        }}
      />
      <motion.div
        aria-hidden
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.35, 0.65, 0.35],
          x: [0, -40, 0],
          y: [0, 25, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-[8%] right-[12%] h-[560px] w-[560px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(200,146,74,0.40), transparent 70%)',
          filter: 'blur(100px)',
        }}
      />
      <motion.div
        aria-hidden
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.30, 0.55, 0.30],
          x: [0, 20, 0],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1,
        }}
        className="absolute top-[40%] left-[60%] h-[420px] w-[420px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(232,200,120,0.32), transparent 70%)',
          filter: 'blur(85px)',
        }}
      />
      <motion.div
        aria-hidden
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.25, 0.5, 0.25],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 3,
        }}
        className="absolute top-[60%] left-[15%] h-[440px] w-[440px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(184,132,58,0.35), transparent 70%)',
          filter: 'blur(95px)',
        }}
      />

      {/* ===== FLOATING 3D SCISSORS (ambient decoration, NOT around logo) ===== */}
      {FLOATING_SCISSORS.map((s) => (
        <motion.div
          key={s.id}
          aria-hidden
          className="absolute pointer-events-none hidden sm:block"
          style={{ top: s.top, left: s.left }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: s.delay, duration: 1 }}
        >
          <motion.div
            animate={{
              y: [0, -25, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: s.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: s.delay,
            }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              animate={{ rotateY: 360, rotateX: 360 }}
              transition={{
                duration: s.rotateDuration,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                transformStyle: 'preserve-3d',
                perspective: '600px',
              }}
            >
              <Scissors
                style={{
                  width: s.size,
                  height: s.size,
                  color: s.color,
                  filter: `drop-shadow(0 0 12px ${s.color}88) drop-shadow(0 0 24px ${s.color}44)`,
                }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      ))}

      {/* Top + bottom accent dividers */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(240,200,120,0.65), rgba(212,160,86,0.85), rgba(240,200,120,0.65), transparent)',
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            'linear-gradient(to right, transparent, rgba(212,160,86,0.65), rgba(240,200,120,0.85), rgba(212,160,86,0.65), transparent)',
        }}
      />

      {/* ===== CENTER STAGE — LOGO + LIGHTING ===== */}
      <div className="relative z-10 flex flex-col items-center px-4">
        {/* Logo container — NO shapes around it, only lighting ON the image */}
        <div
          className="relative flex items-center justify-center"
          style={{ perspective: '1000px' }}
        >
          {/* The logo itself — lighting applied DIRECTLY ON the image (no rectangle/square/conic shapes behind) */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              filter: [
                'drop-shadow(0 0 60px rgba(240,200,120,0.6)) drop-shadow(0 0 100px rgba(212,160,86,0.4))',
                'drop-shadow(0 0 80px rgba(232,200,120,0.7)) drop-shadow(0 0 120px rgba(184,132,58,0.5))',
                'drop-shadow(0 0 70px rgba(200,146,74,0.65)) drop-shadow(0 0 110px rgba(240,200,120,0.45))',
                'drop-shadow(0 0 60px rgba(240,200,120,0.6)) drop-shadow(0 0 100px rgba(212,160,86,0.4))',
              ],
            }}
            transition={{
              scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              filter: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative"
          >
            {/* Lighting sweep overlay (moving gradient, blend overlay) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  repeatDelay: 1.5,
                }}
                className="h-full w-1/2"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,235,180,0.55) 50%, transparent 100%)',
                  mixBlendMode: 'overlay',
                }}
              />
            </div>

            <img
              src={logo}
              alt="CHAPI Barber Shop — Official Logo"
              className="w-96 h-96 max-w-[80vw] max-h-[80vw] object-contain relative z-0"
              style={{
                filter: 'brightness(1.08) contrast(1.08)',
              }}
            />
          </motion.div>
        </div>

        {/* Download Logo button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-12"
        >
          <Button
            type="button"
            onClick={handleDownload}
            className="group relative h-14 px-10 rounded-full font-display font-bold text-base text-stone-900 hover:brightness-105 active:scale-[0.98] transition-all"
            style={{
              background:
                'linear-gradient(135deg, #f0c878 0%, #d4a056 50%, #b8843a 100%)',
              boxShadow:
                '0 12px 32px -8px rgba(212,160,86,0.7), 0 0 40px rgba(240,200,120,0.35), inset 0 1px 0 rgba(255,255,255,0.4)',
            }}
          >
            <Download className="h-5 w-5 transition-transform group-hover:translate-y-0.5" />
            {downloadText || 'Download Logo'}
          </Button>
        </motion.div>

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-5 text-stone-500 text-xs uppercase tracking-[0.3em] text-center"
        >
          {caption || 'Official CHAPI Brand Asset'}
        </motion.p>
      </div>
    </section>
  )
}
