'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { animated, easings, useSprings } from '@react-spring/web'

export type BlurTextAnimateBy = 'words' | 'letters'
export type BlurTextDirection = 'top' | 'bottom'
export type BlurTextEasingName = Exclude<keyof typeof easings, 'steps'>
export type BlurTextEasing = BlurTextEasingName | ((t: number) => number)

export interface BlurTextFrame {
  filter?: string
  opacity?: number
  transform?: string
}

export interface BlurTextProps {
  text?: string
  delay?: number
  className?: string
  animateBy?: BlurTextAnimateBy
  direction?: BlurTextDirection
  threshold?: number
  rootMargin?: string
  animationFrom?: BlurTextFrame
  animationTo?: BlurTextFrame[]
  easing?: BlurTextEasing
  onAnimationComplete?: () => void
}

const BlurText = ({
  text = '',
  delay = 200,
  className = '',
  animateBy = 'words',
  direction = 'top',
  threshold = 0.1,
  rootMargin = '0px',
  animationFrom,
  animationTo,
  easing = 'easeOutCubic',
  onAnimationComplete,
}: BlurTextProps) => {
  const elements = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : text.split('')),
    [animateBy, text]
  )
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLParagraphElement | null>(null)
  const completedRef = useRef(false)
  const onCompleteRef = useRef<(() => void) | undefined>(onAnimationComplete)

  useEffect(() => {
    onCompleteRef.current = onAnimationComplete
  }, [onAnimationComplete])

  const defaultFrom = useMemo<BlurTextFrame>(
    () =>
      animationFrom ||
      (direction === 'top'
        ? { filter: 'blur(10px)', opacity: 0, transform: 'translate3d(0,-50px,0)' }
        : { filter: 'blur(10px)', opacity: 0, transform: 'translate3d(0,50px,0)' }),
    [animationFrom, direction]
  )

  const defaultTo = useMemo<BlurTextFrame[]>(
    () =>
      animationTo || [
        {
          filter: 'blur(5px)',
          opacity: 0.5,
          transform: direction === 'top' ? 'translate3d(0,5px,0)' : 'translate3d(0,-5px,0)',
        },
        { filter: 'blur(0px)', opacity: 1, transform: 'translate3d(0,0,0)' },
      ],
    [animationTo, direction]
  )

  const resolvedEasing = useMemo<(t: number) => number>(
    () => (typeof easing === 'function' ? easing : easings[easing] ?? easings.easeOutCubic),
    [easing]
  )

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(node)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [threshold, rootMargin])

  const targetFrame = defaultTo[defaultTo.length - 1] ?? defaultFrom

  const [springs] = useSprings(
    elements.length,
    (i) => ({
      from: defaultFrom,
      to: inView ? targetFrame : defaultFrom,
      delay: i * delay,
      config: { easing: resolvedEasing },
      onRest: () => {
        if (inView && i === elements.length - 1 && !completedRef.current) {
          completedRef.current = true
          if (onCompleteRef.current) onCompleteRef.current()
        }
      },
    }),
    [inView, elements.length, delay, defaultFrom, targetFrame, resolvedEasing]
  )

  return (
    <p ref={ref} className={`blur-text ${className}`}>
      {springs.map((props, index) => (
        <animated.span
          key={index}
          style={{
            ...props,
            display: 'inline-block',
            willChange: 'transform, filter, opacity',
          }}
        >
          {elements[index] === ' ' ? '\u00A0' : elements[index]}
          {animateBy === 'words' && index < elements.length - 1 && '\u00A0'}
        </animated.span>
      ))}
    </p>
  )
}

export default BlurText
