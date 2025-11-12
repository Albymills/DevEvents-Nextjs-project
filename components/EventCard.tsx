import Image from "next/image";
import Link from "next/link";

interface Props {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

const EventCard = ({ title, image, slug, date, location, time }: Props) => {
  return (
    <Link href={`/events/${slug}`} id="event-card">
      <Image
        src={image}
        className="poster"
        alt={title}
        width={410}
        height={300}
      />
      <div className="flex gap-2 items-center">
        <Image src="icons/calendar.svg" width={14} height={14} alt="location" />
        <p> {location} </p>
      </div>
      <p className="title">{title}</p>
      <div className="datetime">
        <Image src="icons/pin.svg" width={14} height={14} alt="date" />
        <p> {date} </p>
      </div>
      <div className="datetime">
        <Image src="icons/clock.svg" width={14} height={14} alt="time" />
        <p> {time} </p>
      </div>
    </Link>
  );
};

export default EventCard;
