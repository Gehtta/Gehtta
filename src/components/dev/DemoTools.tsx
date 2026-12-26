/**
 * Switches used while building, such as "Viewing as woman". Hidden from
 * everyone unless NEXT_PUBLIC_SHOW_DEMO_TOOLS is "true".
 */
export const showDemoTools = process.env.NEXT_PUBLIC_SHOW_DEMO_TOOLS === 'true'

export default function DemoTools({ children }: { children: React.ReactNode }) {
  return showDemoTools ? <>{children}</> : null
}
