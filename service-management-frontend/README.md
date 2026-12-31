# Service Request Management System — Frontend

A modern, production-ready Next.js 14 frontend for the Service Request Management System.

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | Framework & SSR |
| **TypeScript** | Type safety |
| **TailwindCSS** | Styling |
| **Axios** | HTTP client with JWT interceptors |
| **React Hook Form + Zod** | Form handling & validation |
| **TanStack Table v8** | Sortable, filterable, paginated tables |
| **SweetAlert2** | Delete confirmations |
| **React Hot Toast** | Notifications |
| **React Dropzone** | File uploads |
| **Lucide React** | Icons |

---

## Project Structure

```
service-management-frontend/
├── app/
│   ├── auth/
│   │   ├── login/page.tsx          # JWT login
│   │   └── register/page.tsx       # Registration
│   ├── dashboard/
│   │   ├── layout.tsx              # Sidebar + topbar shell
│   │   ├── requestor/page.tsx      # Requestor dashboard
│   │   ├── technician/page.tsx     # Technician dashboard
│   │   └── hod/page.tsx            # HOD dashboard
│   ├── masters/
│   │   ├── service-request-status/ # Status CRUD
│   │   ├── service-department/     # Department CRUD
│   │   ├── service-department-person/ # Dept person CRUD
│   │   ├── service-type/           # Service type CRUD
│   │   ├── service-request-type/   # Request type CRUD
│   │   └── service-request-type-wise-person/ # Mapping CRUD
│   └── requests/
│       ├── create-request/page.tsx # New request form
│       ├── request-list/page.tsx   # Filterable request list
│       └── request-details/page.tsx# Details + reply thread
├── components/
│   ├── DataTable.tsx               # Reusable table (sort, filter, paginate)
│   ├── MasterPage.tsx              # Generic CRUD page wrapper
│   ├── FormInput.tsx               # Controlled text input
│   ├── SelectInput.tsx             # Controlled select
│   ├── Modal.tsx                   # Accessible modal dialog
│   ├── FileUpload.tsx              # Drag-and-drop file upload
│   ├── StatusBadge.tsx             # Colored status pill
│   ├── StatCard.tsx                # Dashboard metric card
│   └── Loader.tsx                  # Spinner + skeletons
├── services/
│   ├── api.ts                      # Axios instance + interceptors
│   ├── masterService.ts            # All master table APIs
│   └── serviceRequestService.ts   # Request + reply APIs
├── hooks/
│   ├── useAuth.ts                  # Login / logout / register
│   └── useFetch.ts                 # Generic data fetching hook
├── types/
│   ├── user.ts                     # User & auth types
│   ├── service.ts                  # Master table types
│   └── request.ts                  # Request & reply types
└── lib/
    └── utils.ts                    # cn(), formatDate(), etc.
```

---

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost/service-management-api/api
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## API Endpoints Expected

### Authentication
```
POST /api/auth/login
POST /api/auth/register
```

### Masters (pattern repeated for all)
```
GET    /api/serviceRequestStatus
POST   /api/serviceRequestStatus
PUT    /api/serviceRequestStatus/{id}
DELETE /api/serviceRequestStatus/{id}

GET    /api/serviceDept
POST   /api/serviceDept
PUT    /api/serviceDept/{id}
DELETE /api/serviceDept/{id}

GET    /api/serviceDeptPerson
POST   /api/serviceDeptPerson
PUT    /api/serviceDeptPerson/{id}
DELETE /api/serviceDeptPerson/{id}

GET    /api/serviceType
POST   /api/serviceType
PUT    /api/serviceType/{id}
DELETE /api/serviceType/{id}

GET    /api/serviceRequestType
POST   /api/serviceRequestType
PUT    /api/serviceRequestType/{id}
DELETE /api/serviceRequestType/{id}

GET    /api/serviceRequestTypeWisePerson
POST   /api/serviceRequestTypeWisePerson
PUT    /api/serviceRequestTypeWisePerson/{id}
DELETE /api/serviceRequestTypeWisePerson/{id}
```

### Service Requests
```
GET    /api/serviceRequest?StatusID=&ServiceDeptID=&PriorityLevel=&DateFrom=&DateTo=&Page=&PageSize=
POST   /api/serviceRequest          (multipart/form-data with attachments)
GET    /api/serviceRequest/{id}
PUT    /api/serviceRequest/{id}
DELETE /api/serviceRequest/{id}
PATCH  /api/serviceRequest/{id}/assign  { AssignedTechnicianID }
PATCH  /api/serviceRequest/{id}/status  { StatusID }
GET    /api/serviceRequest/{id}/replies
POST   /api/serviceRequestReply     (multipart/form-data)
GET    /api/serviceRequest/dashboard/stats
```

### Expected Stats Response
```json
{
  "total": 42,
  "pending": 10,
  "inProgress": 15,
  "closed": 17,
  "byDept": [
    { "name": "IT Department", "count": 20 },
    { "name": "Maintenance", "count": 22 }
  ],
  "recentRequests": [ ...ServiceRequest[] ]
}
```

---

## Features

### Authentication
- JWT stored in `localStorage`
- Axios interceptor auto-attaches `Authorization: Bearer <token>` header
- Auto-redirect to `/auth/login` on 401
- Role-based routing after login (requestor / technician / hod)

### Dashboard Layout
- Collapsible sidebar with role-filtered navigation
- Mobile-responsive with overlay drawer
- Top navbar with user info and notifications bell

### Master Management (all 6 tables)
- Full CRUD with modal forms
- React Hook Form + Zod validation on all fields
- SweetAlert2 delete confirmation
- TanStack Table with sorting, filtering, pagination

### Request Management
- Create request with priority selector, file upload
- Filterable list (status, dept, priority, date range)
- Detail page with chat-style reply thread
- Inline status update and technician assignment (HOD)

### File Upload
- Drag-and-drop with `react-dropzone`
- Multiple file support with preview list
- File type and size validation

---

## Customization

### Add a new master table
1. Add types to `types/service.ts`
2. Add service methods to `services/masterService.ts`
3. Create `app/masters/your-table/page.tsx` using `<MasterPage>` component
4. Add nav entry in `app/dashboard/layout.tsx`

### Change API base URL
Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=http://your-server.com/api
```

---

## Build for Production

```bash
npm run build
npm start
```
