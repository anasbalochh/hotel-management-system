import React, { useState } from 'react'
import { useData, useToast } from '../store.jsx'
import { DataTable, FormModal, ConfirmModal, StatCard, BarChart, DonutChart, initials, money } from '../components/UI.jsx'
import {
  roomFields, reservationFields, guestFields, housekeepingFields, billingFields,
  staffFields, amenityFields, maintenanceFields, eventFields,
} from '../data/seed.js'

function useCrud(collection) {
  const { get, add, update, remove } = useData()
  const { toast } = useToast()
  const [modal, setModal] = useState({ open: false, editing: null })
  const [confirm, setConfirm] = useState(null)
  const rows = get(collection)

  return {
    rows, modal, setModal, confirm, setConfirm,
    openAdd: () => setModal({ open: true, editing: null }),
    openEdit: (row) => setModal({ open: true, editing: row }),
    close: () => setModal({ open: false, editing: null }),
    submit: (vals, label) => {
      if (modal.editing) { update(collection, modal.editing.id, vals); toast(`${label} updated`, 'success') }
      else { add(collection, vals); toast(`${label} added`, 'success') }
      setModal({ open: false, editing: null })
    },
    askDelete: (row) => setConfirm(row),
    confirmDelete: (label) => { remove(collection, confirm.id); toast(`${label} removed`, 'danger'); setConfirm(null) },
  }
}

/* ================= Dashboard ================= */
export function Dashboard() {
  const { get } = useData()
  const rooms = get('rooms')
  const reservations = get('reservations')
  const billing = get('billing')
  const housekeeping = get('housekeeping')

  const occupied = rooms.filter(r => r.status === 'Occupied').length
  const occupancyRate = rooms.length ? Math.round((occupied / rooms.length) * 100) : 0
  const revenue = billing.filter(b => b.status === 'Paid').reduce((s, b) => s + b.amount, 0)
  const arrivalsToday = reservations.filter(r => r.status === 'Confirmed' || r.status === 'Checked In').length

  const roomBars = ['Available', 'Occupied', 'Reserved', 'Maintenance'].map(s => ({
    label: s, value: rooms.filter(r => r.status === s).length,
    color: s === 'Available' ? '#059669' : s === 'Occupied' ? '#dc2626' : s === 'Reserved' ? '#d97706' : '#6b7280',
  }))

  const taskDonut = ['Pending', 'In Progress', 'Done'].map(s => ({
    label: s, value: housekeeping.filter(h => h.status === s).length,
    color: s === 'Pending' ? '#d97706' : s === 'In Progress' ? '#0284c7' : '#059669',
  })).filter(d => d.value > 0)

  return (
    <>
      <div className="grid grid-4" style={{ marginBottom: 20 }}>
        <StatCard icon="🛎️" iconBg="var(--primary-light)" iconColor="var(--primary-dark)" value={`${occupancyRate}%`} label="Occupancy Rate" trend={{ dir: 'up', value: 'vs 65% last week' }} />
        <StatCard icon="📅" iconBg="var(--info-bg)" iconColor="var(--info)" value={arrivalsToday} label="Active Reservations" />
        <StatCard icon="💰" iconBg="var(--success-bg)" iconColor="var(--success)" value={money(revenue)} label="Revenue Collected" />
        <StatCard icon="🧹" iconBg="var(--warning-bg)" iconColor="var(--warning)" value={housekeeping.filter(h => h.status !== 'Done').length} label="Open Housekeeping Tasks" />
      </div>

      <div className="two-col" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Room Status</div><div className="card-sub">Across all floors</div></div></div>
          <BarChart data={roomBars} />
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Housekeeping Tasks</div><div className="card-sub">By progress</div></div></div>
          <DonutChart data={taskDonut.length ? taskDonut : [{ label: 'No data', value: 1, color: '#e5e7eb' }]} />
        </div>
      </div>
    </>
  )
}

/* ================= Rooms ================= */
export function Rooms() {
  const c = useCrud('rooms')
  const columns = [
    { key: 'roomNumber', label: 'Room', render: r => <span className="cell-strong">{r.roomNumber}</span> },
    { key: 'type', label: 'Type' },
    { key: 'floor', label: 'Floor' },
    { key: 'rate', label: 'Rate/Night', render: r => money(r.rate) },
    { key: 'status', label: 'Status', render: r => (
      <span className={`badge ${r.status === 'Available' ? 'badge-success' : r.status === 'Occupied' ? 'badge-danger' : r.status === 'Reserved' ? 'badge-warning' : 'badge-muted'}`}>{r.status}</span>
    ) },
  ]
  return (
    <>
      <DataTable title="Room Inventory" subtitle={`${c.rows.length} rooms`} columns={columns} rows={c.rows}
        searchKeys={['roomNumber', 'type']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Add Room" emptyIcon="🛎️" emptyMessage="No rooms yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Room' : 'Add Room'} fields={roomFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Add room'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Room')} />
      <ConfirmModal open={!!c.confirm} message={`Remove room ${c.confirm?.roomNumber}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Room')} />
    </>
  )
}

/* ================= Reservations ================= */
export function Reservations() {
  const c = useCrud('reservations')
  const columns = [
    { key: 'guestName', label: 'Guest' },
    { key: 'roomNumber', label: 'Room' },
    { key: 'checkIn', label: 'Check-in' },
    { key: 'checkOut', label: 'Check-out' },
    { key: 'guests', label: 'Guests' },
    { key: 'status', label: 'Status', render: r => (
      <span className={`badge ${r.status === 'Checked In' ? 'badge-success' : r.status === 'Confirmed' ? 'badge-info' : r.status === 'Checked Out' ? 'badge-muted' : 'badge-danger'}`}>{r.status}</span>
    ) },
  ]
  return (
    <>
      <DataTable title="Reservations" subtitle={`${c.rows.length} bookings`} columns={columns} rows={c.rows}
        searchKeys={['guestName', 'roomNumber']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="New Reservation" emptyIcon="📅" emptyMessage="No reservations yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Reservation' : 'New Reservation'} fields={reservationFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Create reservation'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Reservation')} />
      <ConfirmModal open={!!c.confirm} message={`Cancel the reservation for ${c.confirm?.guestName}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Reservation')} />
    </>
  )
}

/* ================= Guests ================= */
export function Guests() {
  const c = useCrud('guests')
  const columns = [
    { key: 'name', label: 'Guest', render: r => (
      <div className="name-cell"><span className="avatar-sm">{initials(r.name)}</span>
        <div><div className="cell-strong">{r.name}</div><div className="n-sub">{r.nationality}</div></div></div>
    ) },
    { key: 'email', label: 'Email' },
    { key: 'visits', label: 'Stays' },
    { key: 'vip', label: 'VIP', render: r => r.vip === 'Yes' ? <span className="badge badge-warning">⭐ VIP</span> : <span className="badge badge-muted">Standard</span> },
  ]
  return (
    <>
      <DataTable title="Guest Directory" subtitle={`${c.rows.length} guests`} columns={columns} rows={c.rows}
        searchKeys={['name', 'email', 'nationality']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Add Guest" emptyIcon="🧳" emptyMessage="No guests yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Guest' : 'Add Guest'} fields={guestFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Add guest'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Guest')} />
      <ConfirmModal open={!!c.confirm} message={`Remove ${c.confirm?.name}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Guest')} />
    </>
  )
}

/* ================= Housekeeping ================= */
export function Housekeeping() {
  const c = useCrud('housekeeping')
  const columns = [
    { key: 'roomNumber', label: 'Room' },
    { key: 'task', label: 'Task' },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'priority', label: 'Priority', render: r => <span className={`badge ${r.priority === 'High' ? 'badge-danger' : r.priority === 'Medium' ? 'badge-warning' : 'badge-muted'}`}>{r.priority}</span> },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${r.status === 'Done' ? 'badge-success' : r.status === 'In Progress' ? 'badge-info' : 'badge-warning'}`}>{r.status}</span> },
  ]
  return (
    <>
      <DataTable title="Housekeeping Tasks" subtitle={`${c.rows.length} tasks`} columns={columns} rows={c.rows}
        searchKeys={['roomNumber', 'task', 'assignedTo']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Add Task" emptyIcon="🧹" emptyMessage="No tasks yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Task' : 'Add Task'} fields={housekeepingFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Add task'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Task')} />
      <ConfirmModal open={!!c.confirm} message={`Remove this task for room ${c.confirm?.roomNumber}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Task')} />
    </>
  )
}

/* ================= Billing ================= */
export function Billing() {
  const c = useCrud('billing')
  const columns = [
    { key: 'guestName', label: 'Guest' },
    { key: 'roomNumber', label: 'Room' },
    { key: 'amount', label: 'Amount', render: r => money(r.amount) },
    { key: 'date', label: 'Date' },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${r.status === 'Paid' ? 'badge-success' : 'badge-warning'}`}>{r.status}</span> },
  ]
  return (
    <>
      <DataTable title="Billing & Folios" subtitle={`${c.rows.length} invoices`} columns={columns} rows={c.rows}
        searchKeys={['guestName', 'roomNumber']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Add Invoice" emptyIcon="🧾" emptyMessage="No invoices yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Invoice' : 'Add Invoice'} fields={billingFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Add invoice'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Invoice')} />
      <ConfirmModal open={!!c.confirm} message={`Remove this invoice for ${c.confirm?.guestName}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Invoice')} />
    </>
  )
}

/* ================= Staff ================= */
export function Staff() {
  const c = useCrud('staff')
  const columns = [
    { key: 'name', label: 'Staff', render: r => (
      <div className="name-cell"><span className="avatar-sm">{initials(r.name)}</span>
        <div><div className="cell-strong">{r.name}</div><div className="n-sub">{r.role}</div></div></div>
    ) },
    { key: 'department', label: 'Department' },
    { key: 'shift', label: 'Shift' },
    { key: 'status', label: 'Status', render: r => <span className={`badge ${r.status === 'On Duty' ? 'badge-success' : 'badge-muted'}`}>{r.status}</span> },
  ]
  return (
    <>
      <DataTable title="Staff Directory" subtitle={`${c.rows.length} employees`} columns={columns} rows={c.rows}
        searchKeys={['name', 'role', 'department']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Add Staff" emptyIcon="👔" emptyMessage="No staff yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Staff' : 'Add Staff'} fields={staffFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Add staff'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Staff member')} />
      <ConfirmModal open={!!c.confirm} message={`Remove ${c.confirm?.name}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Staff member')} />
    </>
  )
}

/* ================= Amenities ================= */
export function Amenities() {
  const c = useCrud('amenities')
  const columns = [
    { key: 'serviceName', label: 'Service', render: r => <div><div className="cell-strong">{r.serviceName}</div><div className="cell-muted">{r.description}</div></div> },
    { key: 'category', label: 'Category' },
    { key: 'price', label: 'Price', render: r => money(r.price) },
    { key: 'availability', label: 'Availability', render: r => <span className={`badge ${r.availability === 'Available' ? 'badge-success' : 'badge-danger'}`}>{r.availability}</span> },
  ]
  return (
    <>
      <DataTable title="Services & Amenities" subtitle={`${c.rows.length} offerings`} columns={columns} rows={c.rows}
        searchKeys={['serviceName', 'category']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Add Service" emptyIcon="🌴" emptyMessage="No amenities yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Service' : 'Add Service'} fields={amenityFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Add service'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Service')} />
      <ConfirmModal open={!!c.confirm} message={`Remove ${c.confirm?.serviceName}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Service')} />
    </>
  )
}

/* ================= Maintenance Requests ================= */
export function Maintenance() {
  const c = useCrud('maintenanceRequests')
  const columns = [
    { key: 'roomNumber', label: 'Room' },
    { key: 'issue', label: 'Issue' },
    { key: 'priority', label: 'Priority', render: r => <span className={`badge ${r.priority === 'High' ? 'badge-danger' : r.priority === 'Medium' ? 'badge-warning' : 'badge-muted'}`}>{r.priority}</span> },
    { key: 'dateReported', label: 'Reported' },
    { key: 'status', label: 'Status', render: r => (
      <span className={`badge ${r.status === 'Resolved' ? 'badge-success' : r.status === 'In Progress' ? 'badge-info' : 'badge-warning'}`}>{r.status}</span>
    ) },
  ]
  return (
    <>
      <DataTable title="Maintenance Requests" subtitle={`${c.rows.length} requests`} columns={columns} rows={c.rows}
        searchKeys={['roomNumber', 'issue', 'reportedBy']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Report Issue" emptyIcon="🛠️" emptyMessage="No maintenance requests yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Request' : 'Report Issue'} fields={maintenanceFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Report'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Request')} />
      <ConfirmModal open={!!c.confirm} message={`Remove this maintenance request for room ${c.confirm?.roomNumber}?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Request')} />
    </>
  )
}

/* ================= Events & Banquets ================= */
export function Events() {
  const c = useCrud('events')
  const columns = [
    { key: 'eventName', label: 'Event', render: r => <div><div className="cell-strong">{r.eventName}</div><div className="cell-muted">{r.hallName}</div></div> },
    { key: 'eventType', label: 'Type' },
    { key: 'date', label: 'Date' },
    { key: 'guestCount', label: 'Guests' },
    { key: 'status', label: 'Status', render: r => (
      <span className={`badge ${r.status === 'Confirmed' ? 'badge-success' : r.status === 'Completed' ? 'badge-muted' : r.status === 'Cancelled' ? 'badge-danger' : 'badge-warning'}`}>{r.status}</span>
    ) },
  ]
  return (
    <>
      <DataTable title="Events & Banquets" subtitle={`${c.rows.length} functions`} columns={columns} rows={c.rows}
        searchKeys={['eventName', 'hallName', 'organizer']} onAdd={c.openAdd} onEdit={c.openEdit} onDelete={c.askDelete}
        addLabel="Add Event" emptyIcon="🎊" emptyMessage="No events booked yet." />
      <FormModal open={c.modal.open} title={c.modal.editing ? 'Edit Event' : 'Add Event'} fields={eventFields}
        values={c.modal.editing || {}} submitLabel={c.modal.editing ? 'Save changes' : 'Add event'}
        onClose={c.close} onSubmit={(v) => c.submit(v, 'Event')} />
      <ConfirmModal open={!!c.confirm} message={`Remove "${c.confirm?.eventName}"?`} onCancel={() => c.setConfirm(null)} onConfirm={() => c.confirmDelete('Event')} />
    </>
  )
}
