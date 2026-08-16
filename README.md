# Airbnb Listings

## Project Description

This project displays Airbnb listings from a JSON dataset using JavaScript Fetch API and async/await.

The page loads and displays the first 50 listings from the provided Airbnb dataset.

## Deployment

GitHub Pages:

[View the deployed website](https://hedyhhuang.github.io/airbnb-listings/)

## Features

Each listing displays:

- Listing name
- Description
- Amenities
- Host name
- Host photo
- Price
- Listing image
- A link to view the original Airbnb listing

## Creative Addition

I added a "View Listing" button to each listing card so users can open the original Airbnb listing in a new tab.

## Technologies Used

- HTML
- CSS
- JavaScript
- Bootstrap
- Fetch API
- JSON

## How It Works

The application uses JavaScript `fetch()` with `async/await` to load listing data from the local JSON file.

Only the first 50 listings are displayed:

```javascript
const res = await fetch("./airbnb_sf_listings_500.json");
const listings = await res.json();

me.redraw(listings.slice(0, 50));