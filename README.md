# Little Lemon - Reserve a Table

## Overview

Little Lemon is a family-owned Mediterranean restaurant in Chicago. This project is the
front-end web app for their site, built as the capstone project for the Meta Front-End
Developer Professional Certificate. It includes the homepage (hero, specials, about
section, footer) and a fully functional table booking system.

## Features

- Responsive homepage built with semantic HTML and CSS Grid/Flexbox, matching the
  Little Lemon Figma wireframe and style guide
- Client-side routing between the homepage and the reservations page (React Router)
- A controlled booking form (date, time, number of guests, occasion) with:
  - HTML5 validation (required fields, min/max guest count, no past dates)
  - React-level validation with explicit, human-readable error messages
  - Available booking times fetched live from an external API and updated based
    on the selected date
  - A confirmation page shown on successful submission
  - Meaningful error feedback if a booking submission fails
- Accessibility support: semantic landmarks (`nav`, `header`, `main`, `footer`),
  `aria-label` attributes, and properly linked form labels
- Unit tests (React Testing Library + Jest) covering form rendering, validation
  states, and the API-driven reducer functions

## Prerequisites

- Node.js and npm

## How to Run the App

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Run the Tests

```bash
npm test
```

Press `a` to run the full test suite. All tests cover the booking form's rendering,
validation states (valid and invalid), and the `initializeTimes`/`updateTimes` reducer
functions that connect to the booking API.

## Project Structure

- `src/App.js` - top-level routing and the `availableTimes` state (shared across
  the booking flow via `useReducer`)
- `src/Nav.js`, `Header.js`, `Main.js`, `Footer.js` - homepage sections
- `src/BookingPage.js`, `BookingForm.js` - the reservation page and its controlled form
- `src/ConfirmedBooking.js` - the confirmation page shown after a successful booking
- `src/App.css` - all styling, including the Little Lemon color palette as CSS
  variables and responsive breakpoints
- `src/assets/` - images and icons used across the site

## Design Decisions

- Booking state (`availableTimes`, `dispatch`) is lifted up to `App` since it needs
  to be shared between the routing layer and the booking form
- Form validation happens at two levels: native HTML5 attributes for immediate
  browser-level prevention, and React state for live, descriptive error messages
- `fetchAPI`/`submitAPI` are loaded as global functions via a script tag rather than
  imported, per the course's provided API library