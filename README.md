# JLF Delivery and Logistics System

Delivery and logistics platform UI for Osun State, Nigeria, built around the "Urban Kineticism" design system (`osun_kinetic/DESIGN.md`).

The repository contains three independent React + Vite applications, one per user role:

| Portal | Location | Purpose |
| ------ | -------- | ------- |
| Admin | `admin/admin-portal` | Operations dashboard: orders, dispatch, fleet tracking, drivers/riders, financials, pricing zones, promos, roles and system settings |
| Customer | `customer/customer-portal` | Customer app: sign up/login, OTP, home, search, order tracking |
| Rider & Driver | `rider-and-driver/rider-and-driver-portal` | Rider/driver app: login, deliveries, status updates, chat, ratings, documents |

The numbered folders (e.g. `customer/06_home_screen`, `admin/admin_login_desktop`) are exported design screens (`code.html` + `screen.png`) that the portals were built from.

## Screenshots

### Admin portal — Overview Dashboard
![Admin overview dashboard](admin/overview_dashboard_desktop/screen.png)

### Customer app — Home Screen
![Customer home screen](customer/06_home_screen/screen.png)

### Rider & Driver app — Home / Online
![Rider home online screen](rider-and-driver/home_online/screen.png)

More design screens are available inside `admin/`, `customer/`, and `rider-and-driver/` (each folder includes `screen.png` and `code.html`).

## Running a portal

Each portal is its own app. From the portal directory:

```bash
cd admin/admin-portal   # or customer/customer-portal, rider-and-driver/rider-and-driver-portal
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run lint` (oxlint), `npm run preview`.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Leaflet** for maps
- **Oxlint** for linting

## Notes

- Authentication in the portals is a client-side demo only (there is no backend in this repository); the admin login uses hardcoded demo credentials.
- The root `package.json` is a leftover workspace config; the portals each have their own dependencies.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to get started. Feel free to open an issue for bugs, ideas, or questions.

## Support

If you find this project useful, consider giving it a ⭐ on GitHub — it helps others discover it.
