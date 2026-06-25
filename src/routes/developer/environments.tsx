import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/developer/environments')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/developer/environments"!</div>
}
