# FloraDesk 🌱

**Smart Nursery Management Dashboard**

FloraDesk is a responsive web application designed to simplify nursery management. It helps users manage plant inventory, monitor stock levels, track inventory value, and access weather information to support better plant care decisions.

## ✨ Features

### 1. Dashboard
- View the total number of plant references.
- Monitor the total quantity of plants.
- Calculate the total inventory value.

### 2. Plant Inventory Management
- Add new plants.
- Edit existing plant information.
- Delete plants with confirmation.
- Display plant details, including name, scientific name, category, price, quantity, and image.
- Highlight critical stock when the quantity is 5 or less.
- Display the first 12 plants with a "Show More" button to load additional plants.

### 3. Search, Filter & Sort
- Search plants by common or scientific name.
- Filter plants by category.
- Sort plants alphabetically (A–Z / Z–A).
- Sort plants by price or quantity.

### 4. Agricultural Weather
- Search for weather information by city.
- Display current temperature, wind speed, and precipitation.
- Provide watering advice based on precipitation.
- Handle loading states, invalid cities, and connection errors.

### 5. Responsive Design
- Responsive layout for mobile, tablet, and desktop screens.
- Tested at 375px, 768px, and 1440px screen widths.

## 🛠️ Technologies Used

- **HTML5** – Application structure.
- **CSS3** – Styling and responsive design.
- **JavaScript (Vanilla JS)** – Application logic and DOM manipulation.
- **JSON** – Plant inventory data.
- **Open-Meteo API** – Geocoding and weather information.
- **Git & GitHub** – Version control and project management.

## 📸 Screenshots

Add your project screenshots in the `screenshots/` folder.

| Dashboard | Plant Inventory |
|---|---|
| `assets/images/dashboard.png` | `ssets/images/Plant-Inventory.png` |

| Weather Section | Mobile View |
|---|---|
| `ssets/images/Weather-Section.png` | `ssets/images/Mobile-View.png` |

## 🚀 Getting Started

### Prerequisites
- A modern web browser.
- Visual Studio Code.
- Live Server extension for Visual Studio Code.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Youssef1211222/B8---FloraDesk-nursery-management-agricultural-weather.git
   ```

2. Open the project folder in Visual Studio Code.

3. Install the Live Server extension if you do not have it.

4. Right-click on `index.html`.

5. Select **Open with Live Server**.

6. The application will open in your default browser.

## 🌐 API

FloraDesk uses the free [Open-Meteo API](https://open-meteo.com/) to retrieve:
- City coordinates through the Geocoding API.
- Current weather information through the Forecast API.

No API key is required.

## 📋 Project Management

Project tasks and user stories are tracked using Jira or GitHub Projects.

**Project Board:** [https://github.com/users/Youssef1211222/projects/9]

## 🔗 Live Demo

**Application:** [https://youssef1211222.github.io/B8---FloraDesk-nursery-management-agricultural-weather/]

---

**Developed as part of the YouCode training program.**

© 2026 FloraDesk. All rights reserved.