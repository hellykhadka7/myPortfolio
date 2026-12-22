'use client'

import { LazyMotion, domAnimation } from 'framer-motion'
import type { ReactElement, ReactNode } from 'react'

interface MotionProviderProps {
  children: ReactNode
}

/**
 * Provides Framer Motion's synchronous `domAnimation` feature set inside a
 * Client Component boundary while keeping the root page a Server Component.
 */
export default function MotionProvider({ children }: MotionProviderProps): ReactElement {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  )
}
