import EventCard from './EventCard'

function EventList({ events }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard
          key={event.id}
          title={event.title}
          category={event.category?.name}
          date={event.date}
          location={event.location}
          image={event.image_url}
          price={event.price}
          href={`/eventos/${event.id}`}
        />
      ))}
    </div>
  )
}

export default EventList
