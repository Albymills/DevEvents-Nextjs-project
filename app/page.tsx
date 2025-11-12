import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";
import Link from "next/link";

const Home = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every <br />
        Dev Event You cant miss
      </h1>
      <p className="text-center mt-2">
        Hackathons, Meetups and Conferences, All in one place
      </p>
      <ExploreBtn />

      <div className="mt-20 space-y-10">
        <h3>Features Events</h3>
        <ul className="events">
          {events.map((event) => (
            <Link href={""} key={event.title}>
              <EventCard {...event} />
            </Link>
          ))}
        </ul>
      </div>
    </section>
  );
};
export default Home;
