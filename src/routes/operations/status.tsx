import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/operations/status')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/operations/status"!</div>
}
