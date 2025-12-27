import Image from "next/image";
import Link from "next/link";

const EventCard = ({ title, image, location, date, time, slug }) => {
	return (
		<Link href={`events${slug}`} id="event-card">
			<Image
				src={image}
				alt={title}
				width={410}
				height={300}
				className="poster"
			/>
			<p className="title">{title}</p>
			<div className="flex gap-2">
				<Image src="/icons/pin.svg" alt="Location" width={14} height={14} />
				<p>{location}</p>
			</div>
			<div className="datetime">
				<div className="flex gap-2">
					<Image src="/icons/calendar.svg" alt="Date" width={14} height={14} />
					<p>{date}</p>
				</div>
				<div className="flex gap-2">
					<Image src="/icons/clock.svg" alt="Time" width={14} height={14} />
					<p>{time}</p>
				</div>
			</div>
		</Link>
	);
};

export default EventCard;
