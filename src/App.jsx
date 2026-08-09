import React, { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Sidebar, Topbar, ConfirmModal } from './components/UI.jsx'
import { DataProvider, ToastProvider, useData, useToast } from './store.jsx'
import * as Pages from './pages/Pages.jsx'

const APP = { name: 'StayFlow', tagline: 'Hotel Management', icon: '🏨' }
const USER = { name: 'Abdullah', role: 'Front Office Manager', initials: 'AB' }

const NAV = [
  { label: 'Overview', items: [{ path: '/', icon: '📊', label: 'Dashboard' }] },
  {
    label: 'Front Desk',
    items: [
      { path: '/reservations', icon: '📅', label: 'Reservations' },
      { path: '/rooms', icon: '🛎️', label: 'Rooms' },
      { path: '/guests', icon: '🧳', label: 'Guests' },
    ],
  },
  {
    label: 'Operations',
    items: [
      { path: '/housekeeping', icon: '🧹', label: 'Housekeeping' },
      { path: '/billing', icon: '🧾', label: 'Billing' },
      { path: '/maintenance', icon: '🛠️', label: 'Maintenance Requests' },
    ],
  },
  {
    label: 'Staff & Experience',
    items: [
      { path: '/staff', icon: '👔', label: 'Staff' },
      { path: '/amenities', icon: '🌴', label: 'Services & Amenities' },
      { path: '/events', icon: '🎊', label: 'Events & Banquets' },
    ],
  },
]

const META = {
  '/': { title: 'Dashboard', sub: 'Hotel overview at a glance' },
  '/reservations': { title: 'Reservations', sub: 'Bookings & check-in/out status' },
  '/rooms': { title: 'Rooms', sub: 'Room inventory & availability' },
  '/guests': { title: 'Guests', sub: 'Guest directory & profiles' },
  '/housekeeping': { title: 'Housekeeping', sub: 'Cleaning & maintenance tasks' },
  '/billing': { title: 'Billing', sub: 'Folios & payment status' },
  '/maintenance': { title: 'Maintenance Requests', sub: 'Facility issues by room' },
  '/staff': { title: 'Staff', sub: 'Hotel personnel directory' },
  '/amenities': { title: 'Services & Amenities', sub: 'Spa, dining & recreation offerings' },
  '/events': { title: 'Events & Banquets', sub: 'Hall bookings & functions' },
}

function Shell() {
  const [open, setOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const { resetAll } = useData()
  const { toast } = useToast()
  const loc = useLocation()
  const meta = META[loc.pathname] || META['/']

  return (
    <>
      <Sidebar appName={APP.name} tagline={APP.tagline} icon={APP.icon} nav={NAV} open={open} />
      <div className="main">
        <Topbar
          title={meta.title} subtitle={meta.sub} user={USER}
          onMenuToggle={() => setOpen(o => !o)} onReset={() => setConfirmOpen(true)}
        />
        <main className="page-content">
          <Routes>
            <Route path="/" element={<Pages.Dashboard />} />
            <Route path="/reservations" element={<Pages.Reservations />} />
            <Route path="/rooms" element={<Pages.Rooms />} />
            <Route path="/guests" element={<Pages.Guests />} />
            <Route path="/housekeeping" element={<Pages.Housekeeping />} />
            <Route path="/billing" element={<Pages.Billing />} />
            <Route path="/maintenance" element={<Pages.Maintenance />} />
            <Route path="/staff" element={<Pages.Staff />} />
            <Route path="/amenities" element={<Pages.Amenities />} />
            <Route path="/events" element={<Pages.Events />} />
          </Routes>
        </main>
      </div>
      <ConfirmModal
        open={confirmOpen}
        message="This will erase all changes and restore the original demo data. Continue?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => { resetAll(); toast('Demo data reset', 'info'); setConfirmOpen(false) }}
      />
    </>
  )
}

export default function App() {
  return (
    <DataProvider>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </DataProvider>
  )
}
