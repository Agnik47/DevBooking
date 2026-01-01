import { notFound } from "next/navigation";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const EventDetailsPage = async ({ params }: { params: { slug: string } }) => {
  const { slug } = params;
  console.log("Event Slug:", slug);

  const request = await fetch(`${BASE_URL}/api/events/${slug}`, { cache: "no-store" });
  const {event: {description, image, overview, date, time , location, mode, agenda, tags}} = await request.json();
  if(!description) {
    return notFound();  
  }
  console.log("Event Details Response:", {description, image, overview, date, time , location, mode, agenda, tags});
  return (
    <section id='event'>
        <div className="header">
          <h1>Event Description</h1>
          <p>{description}</p>


        </div>
    </section>
  );
};

export default EventDetailsPage;
