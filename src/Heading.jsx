import { useRef, useEffect, useState, useMemo } from 'react'
import { useSprings, animated } from '@react-spring/web'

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
}) => {
  const elements = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : text.split('')),
    [animateBy, text]
  )
  const [inView, setInView] = useState(false)
  const ref = useRef(null)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onAnimationComplete)
  onCompleteRef.current = onAnimationComplete

  const defaultFrom = useMemo(
    () =>
      animationFrom ||
      (direction === 'top'
        ? { filter: 'blur(10px)', opacity: 0, transform: 'translate3d(0,-50px,0)' }
        : { filter: 'blur(10px)', opacity: 0, transform: 'translate3d(0,50px,0)' }),
    [animationFrom, direction]
  )

  const defaultTo = useMemo(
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

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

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

  const [springs] = useSprings(
    elements.length,
    (i) => ({
      from: defaultFrom,
      to: inView ? defaultTo[defaultTo.length - 1] : defaultFrom,
      delay: i * delay,
      config: { easing },
      onRest: () => {
        if (inView && i === elements.length - 1 && !completedRef.current) {
          completedRef.current = true
          if (onCompleteRef.current) onCompleteRef.current()
        }
      },
    }),
    [inView, elements.length, delay, defaultFrom, defaultTo, easing]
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
