# Shopping Cart

A fully functional, interactive shopping cart web application built with HTML, CSS, and JavaScript. This project demonstrates DOM manipulation, event handling, and dynamic price calculations.

## Features

- ✨ **Dynamic Quantity Management** - Increase or decrease item quantities with intuitive +/- buttons
- 🗑️ **Remove Items** - Delete products from the cart with a single click
- ❤️ **Wishlist Toggle** - Mark items as favorites with a clickable heart button that changes color
- 💰 **Real-time Total Calculation** - Automatically updates the total price based on quantities and deletions
- 📱 **Responsive Design** - Built with Bootstrap 5 for a modern, mobile-friendly interface
- ♿ **User-Friendly Interface** - Clean, intuitive controls using Font Awesome icons

## Project Structure

```
Shopping-Card/
├── index.html              # Main HTML file with product cards
├── JS/
│   ├── main.js            # Core shopping cart functionality
│   
├── style/
│   └── style.css          # Custom styling
├── assets/                # Product images
│   ├── baskets.png
│   ├── socks.png
│   ├── bag.png
│   └── delete.png
└── README.md              
```

## How to Use

### Adjusting Quantities
- Click the **+** button to increase the quantity of an item
- Click the **-** button to decrease the quantity (minimum of 0)
- The total price updates automatically

### Removing Items
- Click the **trash icon** to remove an item from the cart
- The item will disappear and the total price recalculates

### Marking Favorites
- Click the **heart icon** to mark an item as a favorite
- The heart will turn **red** when liked and **black** when unliked
- Click again to toggle the state

### Viewing Total Price
- The **total price** is displayed at the top of the cart
- It reflects all current quantities and excludes deleted items
- Updates in real-time as you make changes

## Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Styling and layout
- **JavaScript** - DOM manipulation and event handling
- **Bootstrap 5** - Responsive grid and components
- **Font Awesome 6** - Icon library

## File Descriptions

### index.html
Contains the HTML structure with:
- Navigation bar (Bootstrap navbar)
- Shopping container with total price display
- Four product cards (Baskets, Socks, Bag, Delete) with quantity controls, delete, and like buttons

### JS/main.js
Core JavaScript functionality:
- Event listeners for all interactive buttons
- Quantity increment/decrement logic
- Item deletion functionality
- Heart toggle for favorites
- Total price calculation and update

### style/style.css
Custom styling for:
- Layout and spacing
- Icon styling and hover effects
- Card appearance and alignment
- Trash icon color customization

## Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## License

This project is open source and available for educational purposes.

## Author

Created as a DOM manipulation workshop project to demonstrate JavaScript event handling and DOM interactions.

---

**Happy Shopping! 🛒**
