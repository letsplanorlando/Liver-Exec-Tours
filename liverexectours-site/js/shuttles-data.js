// Event shuttle details in one place — the homepage teaser, shuttles.html
// and every event page read this. Update a seat list as bookings come in,
// then re-upload this file only. Square-bracket values are placeholders
// still to be decided (grep for "\[" before any upload).
//
// Each event has:
//   page      the event's own page, or null for an enquiry-only event
//             (its card asks for a price on WhatsApp instead)
//   runs      the dates it runs. One for a single event, one per night for
//             a residency (Oasis). Each run has its cut-off: 5 days before,
//             so people can arrange other transport if it doesn't fill.
//             A run drops off the page once its cut-off date has passed.
//   vehicles  sprinter (16 seats) and/or vito (7 seats), each with its seat
//             price, whole-vehicle private price, the minimum seats for it
//             to run, and the seats already reserved per run:
//               bookedSeats: { '2026-12-11': [3, 4] }
//
// Reserving is free; once a run is confirmed we send payment links. The
// whole-vehicle private option always stays on offer — overflow can go to
// partner firms.
// Sprinter and Vito, prices on enquiry (no seat price set yet).
function ON_REQUEST() {
  return {
    sprinter: { price: null, pricePence: 0, privatePrice: null, minSeats: 13, bookedSeats: {} },
    vito: { price: null, pricePence: 0, privatePrice: null, minSeats: 5, bookedSeats: {} }
  };
}

window.LET_SHUTTLES = {
  events: [
    {
      id: 'nba-manchester',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'NBA Manchester Game',
      category: 'Basketball',
      place: 'Manchester',
      venue: 'Co-op Live, Manchester',
      month: 'JAN',
      day: '17',
      dateLabel: 'Sun 17 Jan 2027',
      blurb: 'Spurs v Pelicans at Co-op Live. Liverpool to the arena and home after the final buzzer.',
      runs: [
        { key: '2027-01-17', label: 'Sun 17 Jan 2027', cutoff: 'Tue 12 Jan', closes: '2027-01-12' }
      ],
      vehicles: ON_REQUEST()
    },
    {
      id: 'charli-xcx',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'Charli XCX',
      category: 'Music',
      place: 'Manchester',
      venue: 'Co-op Live, Manchester',
      month: 'FEB',
      day: '17',
      dateLabel: 'Wed 17 Feb 2027',
      blurb: 'Liverpool to Co-op Live and home after the show.',
      runs: [
        { key: '2027-02-17', label: 'Wed 17 Feb 2027', cutoff: 'Fri 12 Feb', closes: '2027-02-12' }
      ],
      vehicles: ON_REQUEST()
    },
    {
      id: 'england-scotland',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'England v Scotland',
      category: 'Rugby',
      place: 'London',
      venue: 'Allianz Stadium, Twickenham',
      month: 'MAR',
      day: '13',
      dateLabel: 'Sat 13 Mar 2027',
      blurb: 'Six Nations, final weekend. Liverpool to Twickenham and back after the match.',
      runs: [
        { key: '2027-03-13', label: 'Sat 13 Mar 2027', cutoff: 'Mon 8 Mar', closes: '2027-03-08' }
      ],
      vehicles: ON_REQUEST()
    },
    {
      id: 'cheltenham',
      page: 'cheltenham.html',
      name: 'Cheltenham Gold Cup Day',
      category: 'Racing',
      place: 'Cheltenham',
      venue: 'Cheltenham Racecourse',
      month: 'MAR',
      day: '19',
      dateLabel: 'Fri 19 Mar 2027',
      blurb: 'The Friday of the Festival. Home an hour after the last race.',
      runs: [
        { key: '2027-03-19', label: 'Fri 19 Mar 2027', cutoff: 'Sun 14 Mar', closes: '2027-03-14' }
      ],
      vehicles: {
        // Prices on enquiry since 2026-12-14 (Joe). Were: Sprinter £95 a seat / £1,425 whole,
        // Vito £105 / £525. Put the price strings back to show them again.
        sprinter: { price: null, pricePence: 0, privatePrice: null, minSeats: 13, bookedSeats: {} },
        vito: { price: null, pricePence: 0, privatePrice: null, minSeats: 5, bookedSeats: {} }
      }
    },
    {
      id: 'grand-national',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'Grand National Day',
      category: 'Racing',
      place: 'Aintree',
      venue: 'Aintree Racecourse, Liverpool',
      month: 'APR',
      day: '10',
      dateLabel: 'Sat 10 Apr 2027',
      blurb: 'Straight to Aintree and home after the last race. No queues, no parking.',
      runs: [
        { key: '2027-04-10', label: 'Sat 10 Apr 2027', cutoff: 'Mon 5 Apr', closes: '2027-04-05' }
      ],
      vehicles: ON_REQUEST()
    },
    {
      id: 'teddy-swims',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'Teddy Swims',
      category: 'Music',
      place: 'Manchester',
      venue: 'Co-op Live, Manchester',
      month: 'APR',
      day: '16–18',
      dateLabel: '3 nights, 16–18 Apr 2027',
      blurb: 'Pick your night. Liverpool to Co-op Live and home after the show.',
      runs: [
        { key: '2027-04-16', label: 'Fri 16 Apr 2027', cutoff: 'Sun 11 Apr', closes: '2027-04-11' },
        { key: '2027-04-17', label: 'Sat 17 Apr 2027', cutoff: 'Mon 12 Apr', closes: '2027-04-12' },
        { key: '2027-04-18', label: 'Sun 18 Apr 2027', cutoff: 'Tue 13 Apr', closes: '2027-04-13' }
      ],
      vehicles: ON_REQUEST()
    },
    {
      id: 'gracie-abrams',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'Gracie Abrams',
      category: 'Music',
      place: 'Manchester',
      venue: 'Co-op Live, Manchester',
      month: 'APR',
      day: '22–25',
      dateLabel: '3 nights, 22–25 Apr 2027',
      blurb: 'Pick your night. Liverpool to Co-op Live and home after the show.',
      runs: [
        { key: '2027-04-22', label: 'Thu 22 Apr 2027', cutoff: 'Sat 17 Apr', closes: '2027-04-17' },
        { key: '2027-04-24', label: 'Sat 24 Apr 2027', cutoff: 'Mon 19 Apr', closes: '2027-04-19' },
        { key: '2027-04-25', label: 'Sun 25 Apr 2027', cutoff: 'Tue 20 Apr', closes: '2027-04-20' }
      ],
      vehicles: ON_REQUEST()
    },
    {
      id: 'tame-impala',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'Tame Impala',
      category: 'Music',
      place: 'Manchester',
      venue: 'Co-op Live, Manchester',
      month: 'MAY',
      day: '28–29',
      dateLabel: '2 nights, 28–29 May 2027',
      blurb: 'Pick your night. Liverpool to Co-op Live and home after the show.',
      runs: [
        { key: '2027-05-28', label: 'Fri 28 May 2027', cutoff: 'Sun 23 May', closes: '2027-05-23' },
        { key: '2027-05-29', label: 'Sat 29 May 2027', cutoff: 'Mon 24 May', closes: '2027-05-24' }
      ],
      vehicles: ON_REQUEST()
    },
    {
      id: 'oasis',
      page: 'oasis.html',
      name: 'Oasis at the Etihad',
      category: 'Music',
      place: 'Manchester',
      venue: 'Etihad Stadium, Manchester',
      month: 'JUN',
      day: '4–26',
      dateLabel: '11 nights, 4–26 Jun 2027',
      blurb: 'Pick your night. Home after the encore.',
      runs: [
        { key: '2027-06-04', label: 'Fri 4 Jun 2027', cutoff: 'Sun 30 May', closes: '2027-05-30' },
        { key: '2027-06-06', label: 'Sun 6 Jun 2027', cutoff: 'Tue 1 Jun', closes: '2027-06-01' },
        { key: '2027-06-08', label: 'Tue 8 Jun 2027', cutoff: 'Thu 3 Jun', closes: '2027-06-03' },
        { key: '2027-06-11', label: 'Fri 11 Jun 2027', cutoff: 'Sun 6 Jun', closes: '2027-06-06' },
        { key: '2027-06-12', label: 'Sat 12 Jun 2027', cutoff: 'Mon 7 Jun', closes: '2027-06-07' },
        { key: '2027-06-15', label: 'Tue 15 Jun 2027', cutoff: 'Thu 10 Jun', closes: '2027-06-10' },
        { key: '2027-06-18', label: 'Fri 18 Jun 2027', cutoff: 'Sun 13 Jun', closes: '2027-06-13' },
        { key: '2027-06-19', label: 'Sat 19 Jun 2027', cutoff: 'Mon 14 Jun', closes: '2027-06-14' },
        { key: '2027-06-22', label: 'Tue 22 Jun 2027', cutoff: 'Thu 17 Jun', closes: '2027-06-17' },
        { key: '2027-06-25', label: 'Fri 25 Jun 2027', cutoff: 'Sun 20 Jun', closes: '2027-06-20' },
        { key: '2027-06-26', label: 'Sat 26 Jun 2027', cutoff: 'Mon 21 Jun', closes: '2027-06-21' }
      ],
      vehicles: {
        // Prices on enquiry since 2026-12-14 (Joe). Were: Sprinter £39.99 a seat / £599.85 whole,
        // Vito £59.99 / £299.95. Put the price strings back to show them again.
        sprinter: { price: null, pricePence: 0, privatePrice: null, minSeats: 13, bookedSeats: {} },
        vito: { price: null, pricePence: 0, privatePrice: null, minSeats: 5, bookedSeats: {} }
      }
    },
    {
      id: 'sam-fender',
      page: null, // no page of its own: the card's button asks for a price on WhatsApp
      name: 'Sam Fender',
      category: 'Music',
      place: 'Cardiff',
      venue: 'Principality Stadium, Cardiff',
      month: 'JUN',
      day: '10–12',
      dateLabel: '2 nights, 10 & 12 Jun 2027',
      blurb: 'Liverpool to the Principality Stadium and home after the show.',
      runs: [
        { key: '2027-06-10', label: 'Thu 10 Jun 2027', cutoff: 'Sat 5 Jun', closes: '2027-06-05' },
        { key: '2027-06-12', label: 'Sat 12 Jun 2027', cutoff: 'Mon 7 Jun', closes: '2027-06-07' }
      ],
      vehicles: ON_REQUEST()
    }
  ]
};

// ---- No need to edit below this line --------------------------------
// Runs still open for booking (cut-off date not yet passed, visitor's clock).
window.LET_SHUTTLES.openRuns = function (ev) {
  var today = new Date();
  var key = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  return (ev.runs || []).filter(function (r) { return r.closes >= key; });
};
