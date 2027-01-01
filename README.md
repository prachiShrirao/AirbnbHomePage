
# Airbnb Homepage & Property Details

A responsive Airbnb-inspired website built using HTML, CSS, Tailwind CSS, and JavaScript.

The project recreates an Airbnb-style homepage with property listings and a dynamic property details page.

## Features

- Responsive Airbnb-inspired homepage.
- Property listing cards with images and location details.
- Clickable property cards that open individual property details.
- One reusable property details page for multiple listings.
- Dynamic property information based on URL parameters.
- Property titles, ratings, reviews, prices, host information, descriptions, and image galleries populated using JavaScript.
- Tailwind CSS styling.

## Technologies Used

- HTML5
- CSS3
- Tailwind CSS
- JavaScript
- Font Awesome

## How to Run

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Open `index.html` using Live Server.
4. Click any property card to view its details.

## Project Structure

```text
AirbnbHomePage/
│
├── index.html
├── property.html
├── properties.js
├── style.css
│
└── images/
```

## Dynamic Property Details

The project uses URL query parameters to identify the selected property.

For example:

`property.html?id=udaipur`

The JavaScript file reads the property ID and displays the corresponding information from the properties data object.

This allows multiple property listings to share a single reusable details page.

## Future Improvements

- Integrate a database for storing property information.
- Add search and filtering functionality.
- Improve booking and availability interactions.
- Add more property listings and images.
