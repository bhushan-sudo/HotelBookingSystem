# Resortify - Hotel Booking Form

A sleek, responsive, and robust hotel booking form designed for an internship assessment.

## Features

- **Responsive Design**: Adapts perfectly to Mobile, Tablet, and Desktop screens using Tailwind CSS.
- **Date Validation**:
  - Prevents selection of past dates for both Check-in and Check-out.
  - Dynamically restricts Check-out date to be at least one day after Check-in.
  - Real-time validation on date change and form submission.
- **Interactive Feedback**: Dynamic error alerts and a successful confirmation modal.
- **Form Fields**:
  - Check-in/Check-out dates.
  - Room Type (Single, Double, Suite, Presidential).
  - Guest Count (1-10).
  - Special Requests textarea.
- **Clean Code**: Well-structured HTML5 and Vanilla JavaScript.

## Setup Instructions

1. **Clone the repository**:

   ```bash
   git clone <your-repo-url>
   ```

2. **Open the project**:
   Simply open `index.html` in any modern web browser.
3. **Run for development**:
   If using VS Code, use "Live Server" for the best experience.

## Technologies Used

- **HTML5**: Semantic structure.
- **Tailwind CSS**: Modern utility-first styling.
- **JavaScript (ES6)**: Form logic and validation.
- **Google Fonts (Inter)**: Typography.
- **Unsplash API**: High-quality imagery.

## Validation Logic

The script ensures that:

- `checkOut.min` is always `>= checkIn.value + 1 day`.
- Users cannot submit unless both dates are valid.
- Error messages appear immediately if a user attempts to bypass constraints.
