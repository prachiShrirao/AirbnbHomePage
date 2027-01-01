
const bulbulImages = [
    "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0",
    "https://images.unsplash.com/photo-1642195582910-6d3dec42a142?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0",
    "https://images.unsplash.com/photo-1733003538511-4a2c0a42d9c6?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0",
    "https://images.unsplash.com/photo-1749316325068-ccdc0af776fa?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0",
    "https://images.unsplash.com/photo-1722286542992-47268b29aa6b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0"
];

const properties = {
    udaipur: {
        name: "The Udaipur Retreat",
        location: "Udaipur, India",
        type: "Entire villa",
        guests: 4,
        bedrooms: 2,
        beds: 2,
        bathrooms: 2,
        rating: "5.0",
        reviews: 32,
        price: "₹23,758",
        host: "Ananya",
        hostExperience: "5 years on Airbnb",
        images: [...bulbulImages],
        description: "Enjoy a beautiful stay in Udaipur with stunning city views and a peaceful atmosphere."
    },

    nashik: {
        name: "The Pimplad Escape",
        location: "Pimplad Nashik, India",
        type: "Entire villa",
        guests: 6,
        bedrooms: 3,
        beds: 3,
        bathrooms: 2,
        rating: "5.0",
        reviews: 24,
        price: "₹18,054",
        host: "Swati",
        hostExperience: "7 years on Airbnb",
        images: [...bulbulImages],
        description: "Relax in this beautiful property surrounded by lake and garden views."
    },

    mahagaon: {
        name: "The Mountain Hideaway",
        location: "Mahagaon, India",
        type: "Entire cottage",
        guests: 4,
        bedrooms: 2,
        beds: 2,
        bathrooms: 1,
        rating: "5.0",
        reviews: 18,
        price: "₹21,000",
        host: "Rahul",
        hostExperience: "4 years on Airbnb",
        images: [...bulbulImages],
        description: "Wake up to beautiful mountain and valley views in this peaceful getaway."
    },

    karjat: {
        name: "The Karjat Getaway",
        location: "Karjat, India",
        type: "Entire villa",
        guests: 8,
        bedrooms: 4,
        beds: 4,
        bathrooms: 3,
        rating: "4.9",
        reviews: 27,
        price: "₹3,743",
        host: "Priya",
        hostExperience: "6 years on Airbnb",
        images: [...bulbulImages],
        description: "Enjoy a relaxing escape surrounded by beautiful mountains and gardens."
    }
};

// Get the property ID from the URL
const params = new URLSearchParams(window.location.search);
const propertyId = params.get("id");
const property = properties[propertyId];

// Display the selected property
if (!property) {
    document.body.innerHTML = "<h1>Property not found!</h1>";
} else {
    document.title = property.name;

    document.getElementById("property-name").textContent = property.name;

    document.getElementById("property-summary").textContent =
        `${property.location} · ${property.guests} guests · ${property.bedrooms} bedrooms · ${property.beds} beds · ${property.bathrooms} bathrooms`;

    document.getElementById("property-rating").textContent = property.rating;
    document.getElementById("review-count").textContent = property.reviews;

    document.getElementById("property-price").textContent =
        `${property.price} per night`;

    document.getElementById("host-name").textContent = property.host;
    document.getElementById("host-experience").textContent =
        property.hostExperience;

    document.getElementById("property-description").textContent =
        property.description;

    property.images.forEach((image, index) => {
        const imageElement = document.getElementById(`image-${index + 1}`);

        if (imageElement) {
            imageElement.src = image;
            imageElement.alt = property.name;
        }
    });
}
