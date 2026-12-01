import AppLayout from '../../Layouts/AppLayout'
import EventPage from '../../Components/EventPage'
import EventActions from '../../Components/EventActions'

// Detalle público de un evento (/eventos/{id})
export default function Show({ event, can }) {
  return (
    <AppLayout title={event.title}>
      <EventPage event={event} actions={<EventActions eventId={event.id} can={can} />} />
    </AppLayout>
  )
}
