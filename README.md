# Little Lemon — Table Booking Web App

A responsive, accessible React web app for **Little Lemon**, a family-owned Mediterranean
restaurant in Chicago. Users can browse the home page and reserve a table with a validated
booking form; a confirmation page summarises the reservation.

Built as the capstone project for the Meta Front-End Developer course. The API is
**simulated on the client** (`fetchAPI` / `submitAPI`), as taught in the course — there is no backend.

## Features

- **Home page**: navigation bar, hero section, weekly specials, footer.
- **Reservations page** with a form for:
  - **Date**: date picker, cannot be in the past. Defaults to today.
  - **Time**: dropdown filled from the available slots for the chosen date. The slots are
    managed by a `useReducer` reducer and refreshed whenever the date changes.
  - **Number of guests**: whole number from 1 to 10.
  - **Occasion**: Birthday, Anniversary, Engagement, Business or Other.
- **Inline validation**: each field shows a clear error message once the user has interacted
  with it. The submit button stays disabled until the form is valid, and a visible note says why.
- **Submission states**: while a booking is being sent, the fields are locked and the button
  reads "Booking…". If the simulated API fails, an error message explains what happened and the
  user can retry.
- **Friendly form extras**: a progress bar showing how many details are complete, −/+ buttons for the guest count, and a sidebar with opening hours, location and booking policy.
- **Confirmation page** with an animated success tick and a summary of the booking. If you visit the URL directly without
  booking first, it shows a "No reservation found" message instead.
- **Accessibility**: semantic landmarks, skip link, a `<label>` for every control, fields
  grouped in `<fieldset>`/`<legend>`, `aria-invalid`/`aria-describedby`/`role="alert"` for
  errors, a polite live region for progress, keyboard navigation with visible focus,
  focus moved to the heading on the confirmation page, WCAG AA colour contrast, and support for
  `prefers-reduced-motion`.
- **Responsive**: mobile-first layout. The navigation collapses into a menu button below 640px,
  and form fields stack on mobile and sit in two columns on tablet and desktop.

## Tech stack

| Concern    | Choice |
|------------|--------|
| UI         | React 18 (functional components and hooks: `useState`, `useReducer`, `useEffect`, `useMemo`, `useRef`) |
| Tooling    | **Vite 5**, not Create React App, which is deprecated |
| Routing    | React Router v6 |
| Styling    | **Plain CSS** with CSS custom properties (no framework), one stylesheet per component in `src/styles/`. Brand fonts Markazi Text and Karla from Google Fonts |
| Animation  | **Framer Motion 11**: page fade-ins, staggered reveals on scroll, a sliding nav highlight, floating hero badges, an animated progress bar, a self-drawing success tick. Movement is turned off for users who choose reduced motion |
| Testing    | **Jest 29 + React Testing Library** (+ `user-event`, `jest-dom`), with Babel converting JSX for Jest |

## Getting started

Requires Node.js 18 or later (developed on Node 22).

```bash
npm install        # install dependencies
npm start          # start the dev server at http://localhost:3000
npm test           # run the unit tests
npm run test:coverage  # run the tests with a coverage report
npm run build      # build for production into dist/
npm run preview    # serve the production build locally
```

## Folder structure

```
.
├── index.html              # Vite HTML entry
├── vite.config.mjs         # Vite config (dev server on port 3000)
├── jest.config.cjs         # Jest config (jsdom, CSS stubbed)
├── jest.setup.js           # jest-dom matchers and browser stubs needed by Framer Motion
├── babel.config.cjs        # Babel config, used by Jest only
├── public/                 # static assets (favicon)
└── src/
    ├── main.jsx            # React root and router
    ├── App.jsx             # route table
    ├── routerConfig.js     # React Router future flags
    ├── api/
    │   └── api.js          # simulated fetchAPI / submitAPI
    ├── reducers/
    │   └── timesReducer.js # initializeTimes and updateTimes (available times)
    ├── utils/
    │   ├── dateUtils.js    # local-time date parsing and formatting
    │   └── validation.js   # validateBooking: pure validation rules
    ├── components/         # reusable building blocks
    │   ├── motion.js       # shared Framer Motion animation presets
    │   ├── Layout.jsx  Header.jsx  Nav.jsx  Footer.jsx  Hero.jsx
    │   ├── BookingForm.jsx # the reservation form
    │   ├── FormField.jsx   # label + control + hint + error, with ARIA wiring
    │   └── BookingSummary.jsx
    ├── pages/              # one component per route
    │   ├── HomePage.jsx  BookingPage.jsx  ConfirmationPage.jsx
    │   └── AboutPage.jsx  NotFoundPage.jsx
    ├── styles/             # global and per-component CSS
    └── __tests__/          # Jest + RTL test suites
```

### How the pieces fit

`BookingPage` owns the state: it holds `availableTimes` with
`useReducer(updateTimes, …, initializeTimes)` and performs the submission. `BookingForm` only
displays the form. It receives `availableTimes`, `onDateChange` (which dispatches
`UPDATE_TIMES`) and `submitForm`, and it works out its validation errors from the current values
with the pure `validateBooking` function. Because of this split, each layer can be tested on its own.

## Tests

The suites in `src/__tests__/` cover:

- **`timesReducer.test.js`**: `initializeTimes`, updating the times when the date changes,
  empty or invalid dates, and unknown actions.
- **`validation.test.js`**: each validation rule, including past dates, impossible dates such as
  Feb 30, decimal or out-of-range guest counts, and unavailable times.
- **`dateUtils.test.js` / `api.test.js`**: the utility functions, the seeded random generator, and
  `submitAPI` success and failure.
- **`BookingForm.test.jsx`**: rendering, labels and constraints, inline errors and
  `aria-invalid`, the disabled submit button and its explanation, the "no times available" state,
  clearing a time that is no longer offered, submitting with the keyboard, the error state on a
  failed submission, and blocking double submission.
- **`BookingFlow.test.jsx`**: the full flow from booking to confirmation, the failure path, and
  the confirmation page's "No reservation found" state.
- **`Nav.test.jsx`**: landmarks, skip link, the mobile menu's toggle and Escape key, highlighting
  of the current page link, and the 404 page.

## Known limitations

- **No real backend.** Available times are produced by a seeded pseudo-random generator keyed
  on the day of the month, so the 20th of every month has the same slots. Bookings are not
  saved, and booking one slot does not remove it from the list.
- **Failures are simulated.** `submitAPI` fails about 10% of the time on purpose, so you can see
  the error state. If a booking fails, just submit it again.
- **Refreshing the confirmation page** shows "No reservation found", because the booking is
  passed in router state rather than saved anywhere.
- **"Today" comes from the browser's clock** and there is no time-zone handling. Times earlier
  in the day are still offered even when they have already passed.
- **The About & Menu page is a placeholder.**
- **Fonts need an internet connection.** Offline, the page falls back to system fonts.
- **Production hosting** of client-side routes (for example `/booking`) needs a rule that
  sends every path to `index.html`.
