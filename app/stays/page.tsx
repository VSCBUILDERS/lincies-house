import type { Metadata } from "next";
import Link from "next/link";
import { stayListings } from "./stayData";

export const metadata: Metadata = {
  title: "Stays | Furnished Vacation & Monthly Homes in Los Angeles | Lincies House",
  description: "Find furnished Los Angeles homes for vacations, family visits, business travel, relocation and stays of 30 days or longer.",
};

export default function StaysPage() {
  const listingPriority = new Map([
    ["el-sereno-2br-home", 0],
    ["west-covina-4br-home", 1],
    ["rosemead-ev-home-private-rooms", 2],
    ["pink-cute-house", 3],
    ["rosemead-house-private-rooms", 4],
    ["monterey-park-house-private-rooms", 5],
    ["monterey-park-front-back-houses", 6],
    ["dallas-spacious-4br-home", 7],
    ["plano-spacious-4br-home", 8],
  ]);
  const orderedListings = [...stayListings].sort((a, b) => {
    const aPriority = listingPriority.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const bPriority = listingPriority.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    return aPriority - bPriority;
  });
  const houseCards = orderedListings.flatMap((listing) => {
    const options = listing.airbnbOptions?.filter((option) => option.kind === "House") ?? [];
    if (options.length === 0) {
      return [{
        key: listing.slug,
        title: listing.title,
        image: listing.images[0],
        description: listing.description,
        location: listing.location,
        href: `/stays/${listing.slug}`,
      }];
    }
    return options.map((option, index) => ({
      key: `${listing.slug}-house-${index}`,
      title: option.title,
      image: option.image,
      description: option.meta,
      location: listing.location,
      href: `/stays/${listing.slug}#house-options`,
    }));
  });
  const roomCards = orderedListings.flatMap((listing) =>
    (listing.airbnbOptions?.filter((option) => option.kind === "Room") ?? []).map((option, index) => ({
      key: `${listing.slug}-room-${index}`,
      title: option.title,
      image: option.image,
      description: option.meta,
      location: listing.location,
      href: `/stays/${listing.slug}#room-options`,
    })),
  );

  return (
    <main className="stays-page">
      <nav className="stays-nav">
        <Link className="stays-logo" href="/">
          <img src="/assets/lincies-house-logo-transparent.png" alt="Lincies House" />
        </Link>
        <div>
          <Link href="/">Course Home</Link>
          <Link href="#available-homes">All Stays</Link>
          <Link href="/#contact">Contact</Link>
        </div>
      </nav>

      <section className="stays-hero-index">
        <div className="kicker">Lincies House Stays</div>
        <h1>Find Your Stay</h1>
        <p>
          Furnished homes for vacations, family visits, business travel and extended stays in Los Angeles.
          Choose the stay that fits your trip, then explore available homes below.
        </p>
      </section>

      <section className="stay-type-grid" aria-label="Choose a stay type">
        <div className="stay-type-card vacation-stay-card">
          <span>Short stays</span>
          <h2>Vacation &amp; Family Stays</h2>
          <p>Comfortable furnished homes for getaways, family visits and group trips.</p>
          <div className="stay-property-options" aria-label="Vacation and family stay property type">
            <a className="stay-property-option house-property-option" href="#house-stays">
              <small>Entire place</small>
              <strong>House</strong>
              <i>Browse houses →</i>
            </a>
            <a className="stay-property-option room-property-option" href="#room-stays">
              <small>Private stay</small>
              <strong>Room</strong>
              <i>Browse rooms →</i>
            </a>
          </div>
        </div>
        <div className="stay-type-card monthly-stay-card">
          <span>30+ day stays</span>
          <h2>Monthly Furnished Stays</h2>
          <p>Flexible furnished housing for business travel, relocation, healthcare and extended visits.</p>
          <div className="stay-property-options" aria-label="Monthly furnished stay property type">
            <a className="stay-property-option house-property-option" href="#house-stays">
              <small>Entire place</small>
              <strong>House</strong>
              <i>Browse houses →</i>
            </a>
            <a className="stay-property-option room-property-option" href="#room-stays">
              <small>Private stay</small>
              <strong>Room</strong>
              <i>Browse rooms →</i>
            </a>
          </div>
        </div>
      </section>

      <div className="stays-inventory" id="available-homes">
        <section className="stays-listing-section stays-filter-section" id="house-stays">
          <div className="stays-listing-heading">
            <div className="kicker">Entire Places</div>
            <h2>Available Houses</h2>
            <p>Choose a furnished house, guesthouse or private studio.</p>
          </div>
          <div className="stays-card-grid">
            {houseCards.map((card) => (
              <Link className="stays-card" href={card.href} key={card.key}>
                <img src={card.image} alt={card.title} />
                <div>
                  <span>{card.location}</span>
                  <h2>{card.title}</h2>
                  <p>{card.description}</p>
                  <b>View House →</b>
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="stays-listing-section stays-filter-section" id="room-stays">
          <div className="stays-listing-heading">
            <div className="kicker">Private Stays</div>
            <h2>Available Rooms</h2>
            <p>Choose a private room, then open the matching property for its verified Airbnb link.</p>
          </div>
          <div className="stays-card-grid">
            {roomCards.map((card) => (
              <Link className="stays-card" href={card.href} key={card.key}>
                <img src={card.image} alt={card.title} />
                <div>
                  <span>{card.location}</span>
                  <h2>{card.title}</h2>
                  <p>{card.description}</p>
                  <b>View Room →</b>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
