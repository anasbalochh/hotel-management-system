export const STORAGE_KEY = 'stayflow_hotel_data_v1'

export function seedData() {
  return {
    rooms: [
      { id: 1, roomNumber: '101', type: 'Single', floor: 1, rate: 89, status: 'Available' },
      { id: 2, roomNumber: '102', type: 'Double', floor: 1, rate: 129, status: 'Occupied' },
      { id: 3, roomNumber: '201', type: 'Deluxe', floor: 2, rate: 189, status: 'Occupied' },
      { id: 4, roomNumber: '202', type: 'Suite', floor: 2, rate: 349, status: 'Reserved' },
      { id: 5, roomNumber: '301', type: 'Double', floor: 3, rate: 129, status: 'Maintenance' },
      { id: 6, roomNumber: '302', type: 'Deluxe', floor: 3, rate: 189, status: 'Available' },
    ],
    reservations: [
      { id: 1, guestName: 'William Turner', roomNumber: '102', checkIn: '2026-08-06', checkOut: '2026-08-10', status: 'Checked In', guests: 2 },
      { id: 2, guestName: 'Isabella Moreau', roomNumber: '201', checkIn: '2026-08-05', checkOut: '2026-08-09', status: 'Checked In', guests: 1 },
      { id: 3, guestName: 'Kenji Watanabe', roomNumber: '202', checkIn: '2026-08-12', checkOut: '2026-08-16', status: 'Confirmed', guests: 3 },
      { id: 4, guestName: 'Chloe Bennett', roomNumber: '101', checkIn: '2026-07-28', checkOut: '2026-08-02', status: 'Checked Out', guests: 1 },
      { id: 5, guestName: 'Rafael Santos', roomNumber: '302', checkIn: '2026-08-14', checkOut: '2026-08-18', status: 'Confirmed', guests: 2 },
    ],
    guests: [
      { id: 1, name: 'William Turner', email: 'w.turner@example.com', phone: '+1 555-0910', nationality: 'United States', vip: 'Yes', visits: 6 },
      { id: 2, name: 'Isabella Moreau', email: 'i.moreau@example.com', phone: '+33 6 55 09 21', nationality: 'France', vip: 'No', visits: 2 },
      { id: 3, name: 'Kenji Watanabe', email: 'k.watanabe@example.com', phone: '+81 90 5509 32', nationality: 'Japan', vip: 'Yes', visits: 9 },
      { id: 4, name: 'Chloe Bennett', email: 'c.bennett@example.com', phone: '+44 7700 55094', nationality: 'United Kingdom', vip: 'No', visits: 1 },
    ],
    housekeeping: [
      { id: 1, roomNumber: '301', task: 'Maintenance', assignedTo: 'Facilities Team', status: 'In Progress', priority: 'High' },
      { id: 2, roomNumber: '101', task: 'Turnover Cleaning', assignedTo: 'Rosa Jimenez', status: 'Done', priority: 'Medium' },
      { id: 3, roomNumber: '202', task: 'Inspection', assignedTo: 'Front Office', status: 'Pending', priority: 'Low' },
      { id: 4, roomNumber: '102', task: 'Daily Cleaning', assignedTo: 'Rosa Jimenez', status: 'Pending', priority: 'Medium' },
    ],
    billing: [
      { id: 1, guestName: 'William Turner', roomNumber: '102', amount: 516, date: '2026-08-06', status: 'Paid' },
      { id: 2, guestName: 'Isabella Moreau', roomNumber: '201', amount: 756, date: '2026-08-05', status: 'Paid' },
      { id: 3, guestName: 'Chloe Bennett', roomNumber: '101', amount: 445, date: '2026-08-02', status: 'Paid' },
      { id: 4, guestName: 'Kenji Watanabe', roomNumber: '202', amount: 1396, date: '2026-08-12', status: 'Pending' },
    ],
    staff: [
      { id: 1, name: 'Rosa Jimenez', role: 'Housekeeping Supervisor', department: 'Housekeeping', shift: 'Day (7AM-3PM)', phone: '+1 555-1001', status: 'On Duty' },
      { id: 2, name: 'Marcus Webb', role: 'Front Desk Agent', department: 'Front Office', shift: 'Day (8AM-4PM)', phone: '+1 555-1012', status: 'On Duty' },
      { id: 3, name: 'Elena Petrova', role: 'Concierge', department: 'Guest Services', shift: 'Evening (2PM-10PM)', phone: '+1 555-1023', status: 'Off Duty' },
      { id: 4, name: 'David Okoye', role: 'Facilities Technician', department: 'Facilities', shift: 'Day (8AM-4PM)', phone: '+1 555-1034', status: 'On Duty' },
    ],
    amenities: [
      { id: 1, serviceName: 'Full Body Massage', category: 'Spa', price: 120, availability: 'Available', description: '60-minute deep tissue or Swedish massage' },
      { id: 2, serviceName: 'Airport Shuttle', category: 'Transport', price: 35, availability: 'Available', description: 'One-way shuttle to/from the airport' },
      { id: 3, serviceName: 'Rooftop Fine Dining', category: 'Dining', price: 75, availability: 'Available', description: 'Prix fixe tasting menu, rooftop terrace' },
      { id: 4, serviceName: 'Kayak Rental', category: 'Recreation', price: 25, availability: 'Unavailable', description: 'Hourly kayak rental at the marina (seasonal)' },
    ],
    maintenanceRequests: [
      { id: 1, roomNumber: '301', issue: 'AC unit not cooling', reportedBy: 'Rosa Jimenez', priority: 'High', dateReported: '2026-08-07', status: 'In Progress' },
      { id: 2, roomNumber: '104', issue: 'Leaking bathroom faucet', reportedBy: 'Front Desk', priority: 'Medium', dateReported: '2026-08-06', status: 'Open' },
      { id: 3, roomNumber: '210', issue: 'TV remote not working', reportedBy: 'Guest Request', priority: 'Low', dateReported: '2026-08-05', status: 'Resolved' },
      { id: 4, roomNumber: '202', issue: 'Door lock malfunctioning', reportedBy: 'Elena Petrova', priority: 'High', dateReported: '2026-08-08', status: 'Open' },
    ],
    events: [
      { id: 1, eventName: 'Chen-Patel Wedding Reception', eventType: 'Wedding', hallName: 'Grand Ballroom', date: '2026-09-05', organizer: 'Elena Petrova', guestCount: 180, status: 'Confirmed' },
      { id: 2, eventName: 'TechCorp Annual Conference', eventType: 'Corporate', hallName: 'Summit Hall', date: '2026-08-25', organizer: 'Marcus Webb', guestCount: 220, status: 'Confirmed' },
      { id: 3, eventName: "Rivera 50th Birthday", eventType: 'Private Party', hallName: 'Garden Pavilion', date: '2026-08-30', organizer: 'Rosa Jimenez', guestCount: 60, status: 'Tentative' },
      { id: 4, eventName: 'Spring Charity Gala', eventType: 'Gala', hallName: 'Grand Ballroom', date: '2026-05-14', organizer: 'Elena Petrova', guestCount: 300, status: 'Completed' },
    ],
  }
}

/* ---------------- Field schemas for FormModal ---------------- */
export const roomFields = [
  { name: 'roomNumber', label: 'Room number', required: true, placeholder: 'e.g. 101' },
  { name: 'type', label: 'Room type', type: 'select', required: true, options: ['Single', 'Double', 'Deluxe', 'Suite'].map(t => ({ value: t, label: t })) },
  { name: 'floor', label: 'Floor', type: 'number', required: true },
  { name: 'rate', label: 'Nightly rate ($)', type: 'number', required: true },
  { name: 'status', label: 'Status', type: 'select', required: true, options: ['Available', 'Occupied', 'Reserved', 'Maintenance'].map(s => ({ value: s, label: s })) },
]

export const reservationFields = [
  { name: 'guestName', label: 'Guest name', required: true, placeholder: 'e.g. William Turner' },
  { name: 'roomNumber', label: 'Room number', required: true, placeholder: 'e.g. 102' },
  { name: 'checkIn', label: 'Check-in date', type: 'date', required: true },
  { name: 'checkOut', label: 'Check-out date', type: 'date', required: true },
  { name: 'guests', label: 'Number of guests', type: 'number', required: true },
  { name: 'status', label: 'Status', type: 'select', required: true, options: ['Confirmed', 'Checked In', 'Checked Out', 'Cancelled'].map(s => ({ value: s, label: s })) },
]

export const guestFields = [
  { name: 'name', label: 'Full name', required: true, placeholder: 'e.g. William Turner' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'guest@example.com' },
  { name: 'phone', label: 'Phone', placeholder: '+1 555-0100' },
  { name: 'nationality', label: 'Nationality', placeholder: 'e.g. United States' },
  { name: 'vip', label: 'VIP guest', type: 'select', options: [{ value: 'Yes', label: 'Yes' }, { value: 'No', label: 'No' }] },
  { name: 'visits', label: 'Total stays', type: 'number' },
]

export const housekeepingFields = [
  { name: 'roomNumber', label: 'Room number', required: true, placeholder: 'e.g. 101' },
  { name: 'task', label: 'Task', type: 'select', required: true, options: ['Daily Cleaning', 'Turnover Cleaning', 'Inspection', 'Maintenance'].map(t => ({ value: t, label: t })) },
  { name: 'assignedTo', label: 'Assigned to', placeholder: 'e.g. Rosa Jimenez' },
  { name: 'status', label: 'Status', type: 'select', required: true, options: ['Pending', 'In Progress', 'Done'].map(s => ({ value: s, label: s })) },
  { name: 'priority', label: 'Priority', type: 'select', required: true, options: ['Low', 'Medium', 'High'].map(p => ({ value: p, label: p })) },
]

export const billingFields = [
  { name: 'guestName', label: 'Guest name', required: true, placeholder: 'e.g. William Turner' },
  { name: 'roomNumber', label: 'Room number', required: true, placeholder: 'e.g. 102' },
  { name: 'amount', label: 'Amount ($)', type: 'number', required: true },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'status', label: 'Status', type: 'select', required: true, options: ['Paid', 'Pending'].map(s => ({ value: s, label: s })) },
]

export const staffFields = [
  { name: 'name', label: 'Full name', required: true, placeholder: 'e.g. Rosa Jimenez' },
  { name: 'role', label: 'Job title', required: true, placeholder: 'e.g. Housekeeping Supervisor' },
  { name: 'department', label: 'Department', type: 'select', required: true, options: ['Front Office', 'Housekeeping', 'Guest Services', 'Facilities', 'Food & Beverage'].map(d => ({ value: d, label: d })) },
  { name: 'shift', label: 'Shift', placeholder: 'e.g. Day (7AM-3PM)' },
  { name: 'phone', label: 'Phone', placeholder: '+1 555-0100' },
  { name: 'status', label: 'Status', type: 'select', required: true, options: ['On Duty', 'Off Duty'].map(s => ({ value: s, label: s })) },
]

export const amenityFields = [
  { name: 'serviceName', label: 'Service name', required: true, placeholder: 'e.g. Full Body Massage' },
  { name: 'category', label: 'Category', type: 'select', required: true, options: ['Spa', 'Dining', 'Recreation', 'Transport', 'Other'].map(c => ({ value: c, label: c })) },
  { name: 'price', label: 'Price ($)', type: 'number', required: true },
  { name: 'availability', label: 'Availability', type: 'select', required: true, options: ['Available', 'Unavailable'].map(a => ({ value: a, label: a })) },
  { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Short description…' },
]

export const maintenanceFields = [
  { name: 'roomNumber', label: 'Room number', required: true, placeholder: 'e.g. 301' },
  { name: 'issue', label: 'Issue description', required: true, placeholder: 'e.g. AC unit not cooling' },
  { name: 'reportedBy', label: 'Reported by', placeholder: 'e.g. Rosa Jimenez' },
  { name: 'priority', label: 'Priority', type: 'select', required: true, options: ['Low', 'Medium', 'High'].map(p => ({ value: p, label: p })) },
  { name: 'dateReported', label: 'Date reported', type: 'date', required: true },
  { name: 'status', label: 'Status', type: 'select', required: true, options: ['Open', 'In Progress', 'Resolved'].map(s => ({ value: s, label: s })) },
]

export const eventFields = [
  { name: 'eventName', label: 'Event name', required: true, placeholder: 'e.g. Chen-Patel Wedding Reception' },
  { name: 'eventType', label: 'Event type', type: 'select', required: true, options: ['Wedding', 'Corporate', 'Private Party', 'Gala', 'Other'].map(t => ({ value: t, label: t })) },
  { name: 'hallName', label: 'Hall / venue', required: true, placeholder: 'e.g. Grand Ballroom' },
  { name: 'date', label: 'Date', type: 'date', required: true },
  { name: 'organizer', label: 'Organizer', placeholder: 'e.g. Elena Petrova' },
  { name: 'guestCount', label: 'Expected guests', type: 'number' },
  { name: 'status', label: 'Status', type: 'select', required: true, options: ['Tentative', 'Confirmed', 'Completed', 'Cancelled'].map(s => ({ value: s, label: s })) },
]
