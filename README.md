# VERA Communications – Project 2

CCT360 Project 2, Option A: Extend Project 1.

VERA Communications is a creative studio site I made in Project 1. In this project I rebuilt it with
Bootstrap 6 and made it interactive with JavaScript. There is no backend, everything runs in the browser.

**Live site:** https://daphnedaprincez.github.io/CCT360-Project-2/

## Pages

- `index.html` – hub page with a hero carousel and 8 service cards rendered from `js/data.js`
- `detail.html` – client case study (Lào Cai digital campus) with a sidebar and FAQ accordion
- `contact.html` – enquiry form with a live character counter

## Features

- Shared navbar and footer on all pages, with a drawer menu on small screens and the active link marked
- Bootstrap 6 components: navbar with drawer, carousel, cards, accordion, form fields
- Dark mode toggle that switches `data-bs-theme` on `<html>` (button text and `aria-pressed` update)
- Save button on every card that updates the Saved badge in the navbar
- Filter buttons to show services by category
- Read more / Show less toggle on the detail page
- Live character counter on the contact message
- Saved services and theme are remembered with `localStorage`
- Custom CSS Grid (hero tiles and the "In numbers" block) and custom Flexbox (footer and card buttons)
- CSS variables in `css/style.css` that match the Figma style guide and override Bootstrap's primary theme
- Everything works with the keyboard

## Design

Figma blueprint screenshots (desktop 1440 and mobile 390 frames, style guide and components) are in the `design/` folder.

## Image credits

All images in `images/` are my own slides from the Project 1 case study, designed by me in Figma.
The favicon is my own SVG.

## Built with

- [Bootstrap 6](https://getbootstrap.com/) (v6.0.0-alpha.1)
- HTML, CSS and JavaScript
