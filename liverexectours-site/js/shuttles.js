// Shuttles info page: one card per event from js/shuttles-data.js, each
// linking to that event's own page (seat booking lives there, js/event.js).
// Events whose every run is past its cut-off are left out.
document.addEventListener('DOMContentLoaded', function () {
  var shuttles = window.LET_SHUTTLES || {};
  var list = document.querySelector('[data-event-cards]');
  if (!list) return;
  var first = list.firstChild;
  var NAMES = { sprinter: 'Sprinter', vito: 'Vito' };

  (shuttles.events || []).forEach(function (ev) {
    var runs = shuttles.openRuns ? shuttles.openRuns(ev) : ev.runs;
    if (!runs.length) return;
    var keys = ['sprinter', 'vito'].filter(function (k) { return ev.vehicles[k]; });
    var priced = keys.filter(function (k) { return ev.vehicles[k].price; });
    var prices = priced.length
      ? priced.map(function (k) { return NAMES[k] + ' ' + ev.vehicles[k].price; }).join(' · ') + ' a seat'
      : keys.map(function (k) { return NAMES[k]; }).join(' or ') + ' · enquire for prices';

    var card = document.createElement('article');
    card.className = 'event-card';
    card.innerHTML =
      '<div class="event-card-head">' +
        '<div class="event-date"><span></span><strong></strong></div>' +
        '<div><p></p><h3></h3></div>' +
      '</div>' +
      '<div class="event-card-body">' +
        '<p></p>' +
        '<div class="event-card-foot">' +
          '<span class="event-price"><small></small></span>' +
          '<a class="btn btn-dark">Book seats</a>' +
        '</div>' +
      '</div>';
    card.querySelector('.event-date span').textContent = ev.month;
    card.querySelector('.event-date strong').textContent = ev.day;
    card.querySelector('.event-card-head p').textContent = ev.category + ' · ' + ev.place + ' · ' + ev.dateLabel;
    card.querySelector('.event-card-head h3').textContent = ev.name;
    card.querySelector('.event-card-body > p').textContent = ev.blurb || '';
    card.querySelector('.event-price small').textContent = prices;
    var btn = card.querySelector('.event-card-foot a');
    if (ev.page) {
      btn.href = ev.page;
    } else {
      // Enquiry-only event: ask for a price on WhatsApp.
      btn.textContent = 'Enquire';
      btn.target = '_blank';
      btn.rel = 'noopener';
      btn.href = 'https://wa.me/447808299060?text=' + encodeURIComponent(
        'Hi, could I get a price for the ' + ev.name + ' shuttle (' + ev.dateLabel + ')?\nNumber of seats: \nSprinter or Vito: ');
    }
    list.insertBefore(card, first);
  });
});
