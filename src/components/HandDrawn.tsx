import type { CSSProperties, ReactNode } from 'react'
import rough from 'roughjs'
import type { Drawable, Options } from 'roughjs/bin/core'

export const palette = {
  ink: '#111111',
} as const

const generator = rough.generator()

type CommonShapeProps = {
  stroke?: string
  strokeWidth?: number
  className?: string
}

type CanvasProps = {
  width?: number
  height?: number
  children: ReactNode
  label?: string
}

export function Canvas({
  width = 1200,
  height = 720,
  children,
  label = 'Hand-drawn diagram',
}: CanvasProps) {
  return (
    <svg
      className="diagram-canvas"
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  )
}

type RoughPathsProps = {
  drawable: Drawable
  className?: string
}

function RoughPaths({ drawable, className }: RoughPathsProps) {
  return (
    <g className={className}>
      {generator.toPaths(drawable).map((path, index) => (
        <path
          key={index}
          d={path.d}
          fill={path.fill ?? 'none'}
          stroke={path.stroke}
          strokeWidth={path.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </g>
  )
}

function roughOptions(stroke: string, strokeWidth: number, seed: number, dashed = false): Options {
  return {
    stroke,
    strokeWidth,
    roughness: 0.85,
    bowing: 0.65,
    seed,
    fill: undefined,
    preserveVertices: true,
    strokeLineDash: dashed ? [10, 10] : undefined,
  }
}

type BoxProps = CommonShapeProps & {
  x: number
  y: number
  width: number
  height: number
  radius?: number
}

export function Box({
  x,
  y,
  width,
  height,
  radius = 18,
  stroke = palette.ink,
  strokeWidth = 2,
  className,
}: BoxProps) {
  const path = roundedBoxPath(x, y, width, height, radius)
  const drawable = generator.path(
    path,
    roughOptions(stroke, strokeWidth, seedFor(x, y, width, height, radius)),
  )
  return <RoughPaths drawable={drawable} className={className} />
}

function roundedBoxPath(x: number, y: number, width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, height / 2)
  return [
    `M ${x + r} ${y}`,
    `H ${x + width - r}`,
    `Q ${x + width} ${y} ${x + width} ${y + r}`,
    `V ${y + height - r}`,
    `Q ${x + width} ${y + height} ${x + width - r} ${y + height}`,
    `H ${x + r}`,
    `Q ${x} ${y + height} ${x} ${y + height - r}`,
    `V ${y + r}`,
    `Q ${x} ${y} ${x + r} ${y}`,
    'Z',
  ].join(' ')
}

type OvalProps = CommonShapeProps & {
  cx: number
  cy: number
  rx: number
  ry: number
}

export function Oval({
  cx,
  cy,
  rx,
  ry,
  stroke = palette.ink,
  strokeWidth = 2,
  className,
}: OvalProps) {
  const drawable = generator.ellipse(
    cx,
    cy,
    rx * 2,
    ry * 2,
    roughOptions(stroke, strokeWidth, seedFor(cx, cy, rx, ry)),
  )
  return <RoughPaths drawable={drawable} className={className} />
}

type ArrowProps = {
  from: [number, number]
  to: [number, number]
  bend?: number
  color?: string
  strokeWidth?: number
  dashed?: boolean
  className?: string
}

export function Arrow({
  from,
  to,
  bend = 0,
  color = palette.ink,
  strokeWidth = 2,
  dashed = false,
  className,
}: ArrowProps) {
  const [x1, y1] = from
  const [x2, y2] = to
  const dx = x2 - x1
  const dy = y2 - y1
  const horizontalRoute = Math.abs(dx) >= Math.abs(dy)
  const middle = horizontalRoute ? (x1 + x2) / 2 + bend : (y1 + y2) / 2 + bend
  const path = elbowPath(x1, y1, x2, y2, middle, horizontalRoute)
  const angle = horizontalRoute
    ? Math.atan2(0, x2 - middle)
    : Math.atan2(y2 - middle, 0)
  const headLength = 16
  const spread = 0.58
  const left: [number, number] = [
    x2 - headLength * Math.cos(angle - spread),
    y2 - headLength * Math.sin(angle - spread),
  ]
  const right: [number, number] = [
    x2 - headLength * Math.cos(angle + spread),
    y2 - headLength * Math.sin(angle + spread),
  ]
  const seed = seedFor(x1, y1, x2, y2, bend)
  const line = generator.path(path, roughOptions(color, strokeWidth, seed, dashed))
  const head = generator.linearPath(
    [left, [x2, y2], right],
    roughOptions(color, strokeWidth, seed + 1),
  )

  return (
    <g className={className}>
      <RoughPaths drawable={line} />
      <RoughPaths drawable={head} />
    </g>
  )
}

function elbowPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  middle: number,
  horizontalRoute: boolean,
) {
  if (horizontalRoute) {
    if (y1 === y2) return `M ${x1} ${y1} H ${x2}`

    const firstDirection = Math.sign(middle - x1)
    const secondDirection = Math.sign(x2 - middle)
    const verticalDirection = Math.sign(y2 - y1)
    const radius = Math.min(14, Math.abs(middle - x1) / 2, Math.abs(x2 - middle) / 2, Math.abs(y2 - y1) / 2)
    return [
      `M ${x1} ${y1}`,
      `H ${middle - firstDirection * radius}`,
      `Q ${middle} ${y1} ${middle} ${y1 + verticalDirection * radius}`,
      `V ${y2 - verticalDirection * radius}`,
      `Q ${middle} ${y2} ${middle + secondDirection * radius} ${y2}`,
      `H ${x2}`,
    ].join(' ')
  }

  if (x1 === x2) return `M ${x1} ${y1} V ${y2}`

  const firstDirection = Math.sign(middle - y1)
  const secondDirection = Math.sign(y2 - middle)
  const horizontalDirection = Math.sign(x2 - x1)
  const radius = Math.min(14, Math.abs(middle - y1) / 2, Math.abs(y2 - middle) / 2, Math.abs(x2 - x1) / 2)
  return [
    `M ${x1} ${y1}`,
    `V ${middle - firstDirection * radius}`,
    `Q ${x1} ${middle} ${x1 + horizontalDirection * radius} ${middle}`,
    `H ${x2 - horizontalDirection * radius}`,
    `Q ${x2} ${middle} ${x2} ${middle + secondDirection * radius}`,
    `V ${y2}`,
  ].join(' ')
}

type TextProps = {
  x: number
  y: number
  children: ReactNode
  weight?: CSSProperties['fontWeight']
  align?: 'start' | 'middle' | 'end'
  className?: string
}

export function Text({
  x,
  y,
  children,
  weight = 500,
  align = 'middle',
  className,
}: TextProps) {
  const size = 24
  const lines = typeof children === 'string' ? children.split('\n') : [children]

  return (
    <text
      className={className}
      x={x}
      y={y}
      fill={palette.ink}
      fontSize={size}
      fontWeight={weight}
      textAnchor={align}
      dominantBaseline="middle"
    >
      {lines.map((line, index) => (
        <tspan key={index} x={x} dy={index === 0 ? 0 : size * 1.25}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

type ScribbleProps = {
  points: Array<[number, number]>
  color?: string
  strokeWidth?: number
  dashed?: boolean
  className?: string
}

export function Scribble({
  points,
  color = palette.ink,
  strokeWidth = 2,
  dashed = false,
  className,
}: ScribbleProps) {
  const flattened = points.flatMap(([x, y]) => [x, y])
  const drawable = generator.linearPath(
    points,
    roughOptions(color, strokeWidth, seedFor(...flattened), dashed),
  )
  return <RoughPaths drawable={drawable} className={className} />
}

function seedFor(...values: number[]) {
  const seed = values.reduce((result, value, index) => {
    return (result * 31 + Math.round(value * 10) + index) % 2_147_483_647
  }, 17)
  return Math.max(1, Math.abs(seed))
}
