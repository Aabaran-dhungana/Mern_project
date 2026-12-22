# CommunityFix: Local Community Problem Reporting System

A MERN project where residents report local problems in Nepal (potholes, garbage, broken streetlights, drainage, water supply, damaged infrastructure, safety hazards) and administrators review and resolve them.

Built in the same style as the university MERN project: ES6 modules, `Schema` + `model.js`, `expressAsyncHandler` controllers, `Router()` files, `axios({ url, method, data })` calls, `useState` / `useEffect`, `Navbar.jsx` + `NavRoute.jsx`, and plain CSS.

## Requirements

- Node.js 18 or newer
- MongoDB running on `localhost:27017` (or set `MONGO_URL` to an Atlas connection string)

## Run the backend

```bash
cd Backend
npm install
npm start
```

You should see `Application is listening at 8000` and `Connected to db`.

## Make the first admin

Register normally cannot create admins. Run this once with MongoDB running:

```bash
cd Backend
npm run admin
```

This creates `admin@communityfix.com` with password `admin123`. To use your own:

```bash
npm run admin -- youradmin@mail.com yourpassword
```

If the email is already registered, that user becomes an admin.

## Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The backend address is set once in `frontend/src/config.js` (`API_URL`).

## Folder structure

```
CommunityFix/
├── Backend/
│   ├── index.js
│   └── src/
│       ├── connectToDb/connectToDb.js
│       ├── controller/   userController, reportController, adminController
│       ├── routes/       userRouter, reportRouter, adminRouter
│       ├── schema/       userSchema, reportSchema, model
│       └── utils/        auth.js (JWT + isAuthenticated + isAdmin),
│                         upload.js (multer), errorHandler.js,
│                         buildReportFilter.js, createAdmin.js
└── frontend/
    ├── Navbar.jsx
    ├── NavRoute.jsx
    └── src/
        ├── component/    Home, About, ReportProblem, ReadAllReports,
        │                 ReadSpecificReport, UpdateReport, Dashboard,
        │                 AdminDashboard, Login, Register,
        │                 ProtectedRoute, ReportCard, StatusBadge
        ├── config.js     API_URL, category/status lists, token helpers
        ├── App.jsx  App.css  index.css  main.jsx
```

## API

| Method | Route | Access | What it does |
| --- | --- | --- | --- |
| POST | `/user/register` | public | create a resident account |
| POST | `/user/login` | public | returns a JWT and the user |
| GET | `/user/me` | logged in | current user |
| POST | `/report` | logged in | create a report (multipart, optional `image`) |
| GET | `/report` | public | all reports, supports `?search=&category=&status=` |
| GET | `/report/myreports` | logged in | the logged-in user's reports |
| GET | `/report/:id` | public | one report with updates and history |
| PATCH | `/report/:id` | owner, Pending only | edit a report |
| DELETE | `/report/:id` | owner (Pending or Rejected) or admin | delete a report |
| GET | `/admin/dashboard` | admin | totals and counts by status, category, priority |
| GET | `/admin/reports` | admin | all reports with reporter details |
| PATCH | `/admin/report/:id/status` | admin | change status, saved in `statusHistory` |
| PATCH | `/admin/report/:id/priority` | admin | change priority |
| POST | `/admin/report/:id/update` | admin | post an update the resident can see |

Send the token as `Authorization: Bearer <token>`. Authorization is checked on the backend for every protected route, not only hidden in the frontend.

## Rules the project follows

- Only logged-in users can submit reports, and each report stores its creator.
- A resident can edit only their own report, and only while it is `Pending`.
- A resident can delete their own report only while it is `Pending` or `Rejected`.
- Admins can change status and priority, post updates, and delete any report.
- Every status change is added to `statusHistory` with who changed it and when.
- Images are saved in `Backend/uploads` (images only, up to 2MB).

## Before deploying

- Set a real secret: `JWT_SECRET=your-long-random-text` as an environment variable for the backend.
- Change `API_URL` in `frontend/src/config.js` to your server address.
- Set `MONGO_URL` if you use MongoDB Atlas.
