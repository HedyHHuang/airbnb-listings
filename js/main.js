function MainModule(listingsID = "#listings") {
  const me = {};

  const listingsElement = document.querySelector(listingsID);

  function getListingCode(listing) {
    const amenities = JSON.parse(listing.amenities || "[]")
      .slice(0, 6)
      .join(", ");

    const description =
      listing.description
        ?.replace(/<br\s*\/?>/gi, " ")
        .replace(/<[^>]+>/g, "") || "No description available.";

    return `
      <div class="col-md-6 col-lg-4 mb-4">
        <div class="listing card">
          <img
            src="${listing.picture_url}"
            class="card-img-top listing-image"
            alt="${listing.name}"
          />

          <div class="card-body">
            <h2 class="card-title">${listing.name}</h2>

            <h4>${listing.price} / night</h4>

            <div class="host-info">
              <img
                src="${listing.host_thumbnail_url}"
                alt="${listing.host_name}"
                class="host-photo"
              />
              <strong>Hosted by ${listing.host_name}</strong>
            </div>

            <p class="card-text">
              ${description}
            </p>

            <p class="amenities">
              <strong>Amenities:</strong> ${amenities}
            </p>
            <a href="${listing.listing_url}" target="_blank" class="btn btn-primary">View Listing</a>
          </div>
        </div>
      </div>
    `;
  }

  function redraw(listings) {
    listingsElement.innerHTML = "";

    listingsElement.innerHTML = listings.map(getListingCode).join("\n");
  }

  async function loadData() {
    const res = await fetch("./airbnb_sf_listings_500.json");
    const listings = await res.json();

    me.redraw(listings.slice(0, 50));
  }

  me.redraw = redraw;
  me.loadData = loadData;

  return me;
}

const main = MainModule();

main.loadData();