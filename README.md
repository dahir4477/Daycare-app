# CareNest - Daycare Management Dashboard

A modern, production-grade SaaS platform for daycare management built with Next.js 14, TypeScript, and Supabase.

## Features

- **Authentication**: Secure login with Supabase Auth
- **Dashboard**: Comprehensive overview with KPIs, charts, and alerts
- **Children Management**: Track enrolled children and their information
- **Attendance Tracking**: Daily check-ins and attendance records
- **Staff Management**: Manage staff schedules and certifications
- **Billing**: Handle invoices and payments
- **Communications**: Send messages to parents and staff
- **Reports**: Generate comprehensive analytics
- **Integrations**: WhatsApp, Email, Stripe, QuickBooks (placeholders ready)
- **Responsive Design**: Works on desktop, tablet, and mobile

## Tech Stack

- Next.js 14 (App Router)
- TypeScript (strict mode)
- Tailwind CSS
- shadcn/ui components
- Recharts for data visualization
- Supabase (Auth + Database + Storage)
- Fully accessible (ARIA compliant)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Then update the values:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key to `.env.local`
3. Set up authentication in Supabase dashboard
4. Create necessary database tables (see Database Schema below)

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

### 5. Login

- For demo purposes, set up a user in Supabase Authentication
- Login at `/login` will automatically redirect to `/dashboard`

## Project Structure

```
/app
  /login              # Login page
  /dashboard          # Main dashboard (default homepage)
  /children           # Children management
  /attendance         # Attendance tracking
  /meals              # Meals & nutrition
  /activities         # Daily activities
  /medications        # Medication management
  /staff              # Staff management
  /billing            # Billing & payments
  /incidents          # Incident reports
  /communications     # Parent communication
  /documents          # Document storage
  /reports            # Reports & analytics
  /integrations       # Third-party integrations
  /insights           # Advanced insights
  /settings           # Settings

/components
  Sidebar.tsx         # Main navigation sidebar
  Topbar.tsx          # Top navigation bar
  StatCard.tsx        # KPI card component
  ChartCard.tsx       # Chart wrapper component
  AlertCard.tsx       # Alert display component
  RegistrationModal.tsx  # New child registration form
  PageLayout.tsx      # Shared page layout

/lib
  supabaseClient.ts   # Supabase browser client
  auth.ts             # Authentication utilities
  utils.ts            # Utility functions

middleware.ts         # Route protection middleware
```

## Database Schema

Create these tables in Supabase:

```sql
-- Add your database schema here
-- This is a placeholder for the actual schema
```

## Features Overview

### Dashboard
- 4 KPI cards (Active Children, Staff On Duty, Attendance Rate, Monthly Revenue)
- Alert panels (Check-ins, Ratio Alerts, License Expiry, AI Checks)
- Charts (Enrollment Growth, Revenue Trend)
- Communication status panel
- Document health monitoring

### Registration Modal
- Comprehensive child registration form
- Parent information collection
- Emergency contact details
- Medical notes and allergies
- Classroom assignment
- Document upload (ready for Supabase Storage)

### Authentication
- Protected routes via middleware
- Automatic redirect to dashboard after login
- Secure session management
- Logout functionality

## Security

- ✅ TypeScript strict mode enabled
- ✅ No exposed API keys
- ✅ Authentication middleware
- ✅ Input validation with Zod (ready to implement)
- ✅ No unused code
- ✅ ARIA compliant components

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Build for Production

```bash
npm run build
npm start
```

## Integration Placeholders

The following integrations are structured and ready to implement:

- WhatsApp Cloud API (mock UI ready)
- SendGrid / Gmail API (mock UI ready)
- Stripe billing (component ready)
- QuickBooks (component ready)
- PDFKit for reports (service layer ready)
- OCR (placeholder for future)

## Support

For issues or questions, please refer to the documentation or contact support.

## License

Proprietary - All rights reserved
