// =====================================
// HOTEL ADMIN DASHBOARD - JAVASCRIPT
// Admin Dashboard & Analytics
// =====================================

// Dashboard statistics
const dashboardData = {
    totalRooms: 120,
    totalBookings: 85,
    availableRooms: 35,
    totalRevenue: 125000
};

// Display dashboard statistics
function updateDashboard() {

    const rooms = document.getElementById("totalRooms");
    const bookings = document.getElementById("totalBookings");
    const available = document.getElementById("availableRooms");
    const revenue = document.getElementById("totalRevenue");

    if (rooms) rooms.textContent = dashboardData.totalRooms;

    if (bookings) bookings.textContent = dashboardData.totalBookings;

    if (available) available.textContent = dashboardData.availableRooms;

    if (revenue) {
        revenue.textContent = "₹" + dashboardData.totalRevenue.toLocaleString("en-IN");
    }
}

// Booking status message
function showBookingMessage() {
    alert("Welcome to Hotel Admin Dashboard!");
}

// Current date display
function displayDate() {
    const dateElement = document.getElementById("currentDate");

    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }
}

// Initialize dashboard
document.addEventListener("DOMContentLoaded", function () {
    updateDashboard();
    displayDate();

    console.log("Hotel Admin Dashboard Loaded Successfully!");
});
