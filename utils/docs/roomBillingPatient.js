// User-guide text for: Room, Billing and Patient Portal screens.
// Each screen's `items` match the numbered red boxes in public/docs/img/<image>.png 1:1.

const FINDER_ITEMS = (pick) => [
  { n: 1, kind: 'dropdown', label: 'Search by mobile number', text: `Type the patient's mobile number and pick the patient from the list. The name and ID boxes fill in by themselves.` },
  { n: 2, kind: 'dropdown', label: 'Search by patient name', text: 'Type the patient\'s name and pick the right person from the list. The other two boxes fill in by themselves.' },
  { n: 3, kind: 'dropdown', label: 'Search by patient ID', text: 'Type the patient ID (for example PAT0001) and pick it from the list. Use any one of the three boxes; you do not need all three.' },
  { n: 4, kind: 'button', label: 'Next', text: `Goes on to the next step (${pick}). The button stays greyed out until a patient is picked.` },
];

export default [
  {
    id: 'room',
    title: 'Room',
    intro: 'Set up the hospital rooms and room categories, admit patients to a bed, follow who is admitted, and bill room stays.',
    screens: [
      {
        id: 'room-categories',
        title: 'Room Categories',
        menu: 'Room > Room Categories',
        who: 'Ward / room managers',
        purpose:
          'A room category is a type of room (for example General, Deluxe or ICU) with one price per day and a list of amenities. Every room you add belongs to a category, and the category price is what a patient is charged for each day of the stay. Use this screen to create a new category. The "Update / Delete" tab next to "Add category" is used to change or remove categories that already exist.',
        image: 'room-categories',
        items: [
          { n: 1, kind: 'tab', label: 'Add category tab', text: 'Shows the form to create a new category. The other tab, "Update / Delete", lists the categories you already have so you can edit or remove them.' },
          { n: 2, kind: 'textbox', label: 'Category name', text: 'Type the name of the category. Use 2 to 50 characters; letters, numbers and spaces only.' },
          { n: 3, kind: 'textbox', label: 'Price per day (₹)', text: 'Type what one day in this category costs, in rupees. It must be a number above 0.' },
          { n: 4, kind: 'checkbox', label: 'Sofa', text: 'Switch on if rooms in this category have a sofa.' },
          { n: 5, kind: 'checkbox', label: 'TV', text: 'Switch on if rooms in this category have a TV.' },
          { n: 6, kind: 'checkbox', label: 'Refrigerator', text: 'Switch on if rooms in this category have a refrigerator.' },
          { n: 7, kind: 'checkbox', label: 'Attached bathroom', text: 'Switch on if rooms in this category have their own bathroom.' },
          { n: 8, kind: 'checkbox', label: 'Air conditioning', text: 'Switch on if rooms in this category are air conditioned.' },
          { n: 9, kind: 'textbox', label: 'Other amenities (optional)', text: 'Type any other facilities, such as "Wheelchair access". You can leave it empty. Letters, numbers and spaces only, up to 200 characters.' },
          { n: 10, kind: 'button', label: 'Add category', text: 'Saves the new category. If a field is wrong, a red message appears under it and nothing is saved.' },
        ],
        steps: [
          'Type the category name (2) and the price per day (3).',
          'Switch on every amenity that applies (4 to 8), and add any extra facilities in the last box (9) if you wish.',
          'Press "Add category" (10).',
          'To change or delete a category later, open the "Update / Delete" tab (1).',
        ],
        tips: [
          'The price per day is used when a patient is billed for a stay, so check it before saving.',
          'Add the category here first. You cannot add a room until at least one category exists.',
        ],
      },
      {
        id: 'room-add',
        title: 'Add Room',
        menu: 'Room > Add Room',
        who: 'Ward / room managers',
        purpose:
          'Adds a new room to a department and says how many beds it has and which category it belongs to. Patients can only be admitted to rooms that exist here and still have a free bed. When you pick a category, a panel beside the form shows its price and amenities.',
        image: 'room-add',
        items: [
          { n: 1, kind: 'textbox', label: 'Room number', text: 'Type the room number or name, for example R101. Letters, numbers and underscore only, up to 10 characters.' },
          { n: 2, kind: 'textbox', label: 'Floor', text: 'Type the floor as a whole number. Use 0 for the ground floor.' },
          { n: 3, kind: 'dropdown', label: 'Department', text: 'Pick the department the room belongs to. Doctors of that department admit their inpatients into its rooms.' },
          { n: 4, kind: 'dropdown', label: 'Room category', text: 'Pick the category. Each choice shows its price per day. The panel beside the form lists the amenities.' },
          { n: 5, kind: 'textbox', label: 'Beds', text: 'Type how many beds the room has. It must be a whole number above 0.' },
          { n: 6, kind: 'button', label: 'Add room', text: 'Saves the room. If a field is missing or wrong, a red message appears under it and nothing is saved.' },
        ],
        steps: [
          'Type the room number (1) and the floor (2).',
          'Pick the department (3) and the room category (4).',
          'Type the number of beds (5).',
          'Press "Add room" (6).',
        ],
        tips: ['The department list is fixed; you can only pick from the departments the hospital already has.'],
      },
      {
        id: 'room-rooms',
        title: 'Rooms',
        menu: 'Room > Rooms',
        who: 'Ward / room managers, reception',
        purpose:
          'Lists every room with its floor, department, category, number of beds and status (In service, Full or Not in use). Use the two filters to narrow the list, and the icons on each row to change or delete a room.',
        image: 'room-rooms',
        items: [
          { n: 1, kind: 'dropdown', label: 'Filter by department', text: 'Type or pick a department to see only its rooms. Clear it to see every department again.' },
          { n: 2, kind: 'dropdown', label: 'Category', text: 'Pick a room category to see only rooms of that type, or "All categories" to see all.' },
          { n: 3, kind: 'button', label: 'Edit (pencil icon)', text: 'On every row: opens a window to change that room. See "Edit Room".' },
          { n: 4, kind: 'button', label: 'Delete (bin icon)', text: 'On every row: asks you to confirm, then deletes that room.' },
          { n: 5, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many rooms to show on one page (10 or 20).' },
          { n: 6, kind: 'button', label: 'Previous page', text: 'Goes back one page of rooms.' },
          { n: 7, kind: 'button', label: 'Next page', text: 'Goes to the next page of rooms.' },
        ],
        steps: [
          'Use the department filter (1) and the category filter (2) to find the room.',
          'Press the pencil (3) to change the room, or the bin (4) to delete it.',
          'Use the arrows (6, 7) to move between pages.',
        ],
        tips: [
          'Deleting a room cannot be undone. A room that has current admissions cannot be deleted; the system shows a message instead.',
          'The status "Full" means every bed is taken.',
        ],
      },
      {
        id: 'room-edit-room',
        title: 'Edit Room',
        menu: 'Room > Rooms',
        who: 'Ward / room managers',
        purpose:
          'The window that opens when you press the pencil on a room in the Rooms list. It has the same fields as Add Room, already filled in, plus the room\'s status. It only closes with Cancel or Save; clicking outside the window or pressing Escape does nothing.',
        image: 'room-edit-room',
        items: [
          { n: 1, kind: 'textbox', label: 'Room number', text: 'Change the room number if needed. Letters, numbers and underscore only, up to 10 characters.' },
          { n: 2, kind: 'textbox', label: 'Floor', text: 'Change the floor. Whole number; 0 is the ground floor.' },
          { n: 3, kind: 'dropdown', label: 'Department', text: 'Move the room to another department if needed.' },
          { n: 4, kind: 'dropdown', label: 'Room category', text: 'Pick a different category if the room type has changed.' },
          { n: 5, kind: 'textbox', label: 'Beds', text: 'Change the number of beds. Whole number above 0.' },
          { n: 6, kind: 'dropdown', label: 'Status', text: 'Choose "In service", "Full" or "Not in use".' },
          { n: 7, kind: 'button', label: 'Cancel', text: 'Closes the window without saving anything.' },
          { n: 8, kind: 'button', label: 'Save', text: 'Saves the changes and closes the window. If a field is wrong, a red message appears and the window stays open.' },
        ],
        steps: ['Change the fields you need (1 to 6).', 'Press "Save" (8), or "Cancel" (7) to leave without changes.'],
        tips: ['Use "Not in use" to take a room out of service instead of deleting it.'],
      },
      {
        id: 'room-admit',
        title: 'Admit Patient',
        menu: 'Room > Admit Patient',
        who: 'Reception, ward staff',
        purpose:
          'Step 1 of 2 for putting a patient in a hospital bed. Here you find the patient. In step 2 you choose the inpatient doctor and the room.',
        image: 'room-admit',
        items: FINDER_ITEMS('choose the doctor and room'),
        steps: [
          'Find the patient using any one of the three boxes (1, 2 or 3).',
          'Press "Next" (4) to go to step 2 (see "Admit Patient - choose doctor").',
        ],
        tips: ['The patient must already be registered. If you cannot find them, register them first under Reception > Register Patient.'],
      },
      {
        id: 'room-admit-2',
        title: 'Admit Patient - choose doctor',
        menu: 'Room > Admit Patient',
        who: 'Reception, ward staff',
        purpose:
          'Step 2 of 2 of Admit Patient (see the first Admit Patient screen). The patient\'s name, ID and mobile are shown at the top. Pick an inpatient doctor; the rooms with a free bed in that doctor\'s department then appear below, and you tick the room and press the admit button.',
        image: 'room-admit-2',
        items: [
          { n: 1, kind: 'button', label: 'Change patient', text: 'Goes back to step 1 so you can find a different patient.' },
          { n: 2, kind: 'dropdown', label: 'Select doctor (inpatient)', text: 'Pick the doctor who will look after the patient in hospital. The list shows inpatient doctors only. After you pick one, a table of rooms with a free bed in that doctor\'s department appears.' },
          { n: 3, kind: 'button', label: 'Admit patient', text: 'Admits the patient into the chosen room. It stays greyed out until a doctor and a room are chosen.' },
        ],
        steps: [
          'Pick the inpatient doctor (2).',
          'In the table of rooms that appears, tick the room you want. Its price per day and amenities are shown beside the table.',
          'Check the admission date (it starts as today; it cannot be in the past).',
          'Press "Admit patient" (3). The screen goes back to step 1 for the next patient.',
        ],
        tips: [
          'If the patient is already in a bed, this screen shows a note saying where, and the button reads "Shift patient". Choose the new doctor and room and set the date and time of the shift (not in the future and at most 2 days back).',
          'If no rooms are listed, there is no free bed in that doctor\'s department.',
        ],
      },
      {
        id: 'room-admissions',
        title: 'Admissions',
        menu: 'Room > Admissions',
        who: 'Ward staff, room billing staff',
        purpose:
          'Shows the patients who are in the hospital and where they are. The "Admitted" tab lists patients currently in a bed. When a patient is leaving, press "Ready for billing" so their stay can be billed. The "Billed" tab then shows patients whose stay is billed and who can be discharged, and "All patients" shows every admission.',
        image: 'room-admissions',
        items: [
          { n: 1, kind: 'tab', label: 'Admitted tab', text: 'Lists patients who are in a bed now. The other tabs are "Billed" and "All patients".' },
          { n: 2, kind: 'textbox', label: 'Search by patient name or ID', text: 'Type part of a patient\'s name or ID to narrow the list. Letters, numbers and spaces only.' },
          { n: 3, kind: 'button', label: 'Ready for billing', text: 'On every row: asks you to confirm, then marks that patient\'s stay as ready to be billed. It then appears on the IPD Bills desk.' },
          { n: 4, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many patients to show on a page (10 or 20).' },
          { n: 5, kind: 'button', label: 'Previous page', text: 'Goes back one page.' },
          { n: 6, kind: 'button', label: 'Next page', text: 'Goes to the next page.' },
        ],
        steps: [
          'Open the "Admitted" tab (1) and find the patient (2).',
          'When the patient is ready to leave, press "Ready for billing" (3) and confirm.',
          'Collect the payment under Room > IPD Bills.',
          'Open the "Billed" tab and press "Discharge" to free the bed.',
        ],
        tips: [
          'Discharging a patient frees the bed. Cancelling an admission (on the "All patients" tab) also frees the bed. Both ask you to confirm first.',
          'You only see the buttons your role allows.',
        ],
      },
      {
        id: 'room-bills',
        title: 'IPD Bills',
        menu: 'Room > IPD Bills',
        who: 'Room billing staff',
        purpose:
          'Step 1 of 2 of the IPD billing desk: find the patient. The next step is the shared biller desk (see Billing > Patient Bills - the desk), which here shows only inpatient charges: the room stay and the inpatient doctor charge.',
        image: 'room-bills',
        items: FINDER_ITEMS('the biller desk'),
        steps: [
          'Find the patient using any one of the three boxes (1, 2 or 3).',
          'Press "Next" (4). The patient\'s pending inpatient charges are shown with tick boxes; see "Patient Bills - the desk" in the Billing section for how to take payment.',
        ],
        tips: [
          'The room stay is paid as a whole. The inpatient doctor\'s charge for that stay is ticked and paid together with the room and cannot be paid on its own.',
          'Marking an item as billed cannot be undone from this screen.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    title: 'Billing',
    intro: 'Collect payment for a patient\'s pending charges and mark them as billed.',
    screens: [
      {
        id: 'billing-bills',
        title: 'Patient Bills',
        menu: 'Billing > Patient Bills',
        who: 'Billing staff',
        purpose:
          'Step 1 of 2: find the patient whose bill you want to collect. The same two-step desk is used by Consultation Bills, Medicine Bills, Lab Bills and IPD Bills; each department\'s desk shows only its own kind of charge, while Patient Bills shows every kind your role is allowed to bill.',
        image: 'billing-bills',
        items: FINDER_ITEMS('the biller desk'),
        steps: [
          'Find the patient using any one of the three boxes (1, 2 or 3).',
          'Press "Next" (4) to open the biller desk (see "Patient Bills - the desk").',
        ],
        tips: ['If "Nothing pending for this patient" appears on the next step, there is nothing to collect.'],
      },
      {
        id: 'billing-bills-2',
        title: 'Patient Bills - the desk',
        menu: 'Billing > Patient Bills',
        who: 'Billing staff',
        purpose:
          'Step 2 of 2 of Patient Bills. It shows the patient\'s pending charges, one card for each appointment, with a tick box on every item: consultation, medicines, lab tests and room stays. Tick what the patient is paying now, check the total, take the money, then press the green button to mark those items as billed. This is the same desk as Consultation Bills, Medicine Bills, Lab Bills and IPD Bills; only the kinds of charge shown differ.',
        image: 'billing-bills-2',
        items: [
          { n: 1, kind: 'button', label: 'Change patient', text: 'Goes back to step 1 to pick a different patient.' },
          { n: 2, kind: 'checkbox', label: 'Select every item of this appointment', text: 'Ticks or unticks all the items in that appointment card in one go. A dash in the box means only some items are ticked.' },
          { n: 3, kind: 'checkbox', label: 'Pay this item', text: 'On every row: ticks the item the patient is paying now. Untick an item to leave it unpaid for later. The "Selected" amount at the top of the card follows your ticks.' },
          { n: 4, kind: 'button', label: 'Paid ₹... - mark as billed', text: 'Shows the total of the ticked items. Pressing it asks you to confirm that the patient has paid that amount, then marks the ticked items as billed. It is greyed out and reads "Select the items that were paid" when nothing is ticked.' },
        ],
        steps: [
          'Check the patient\'s name and ID at the top.',
          'Tick the items being paid, or tick the box at the top of the card (2) for the whole appointment. Use the row boxes (3) for single items.',
          'Check "Total to collect" and take the payment.',
          'Press the green button (4) and confirm in the window that appears.',
          'The desk returns to the patient search, ready for the next patient.',
        ],
        tips: [
          'Marking items as billed cannot be undone here. Confirm the money has actually been received first.',
          'Only the ticked items are marked as billed. Anything left unticked stays pending.',
          'You only see and can bill the kinds of charge your role covers. Other kinds will not appear.',
          'A room stay is billed in full. The inpatient doctor\'s charge appears under it as "paid with the room" and follows the room\'s tick box.',
        ],
      },
    ],
  },
  {
    id: 'patient-portal',
    title: 'Patient Portal',
    intro: 'The pages a patient sees after logging in: booking an appointment, viewing past visits, and paying bills. They appear as direct items in the left menu, not under a main menu.',
    screens: [
      {
        id: 'patient-book-appointment',
        title: 'Book Appointment',
        menu: 'Book Appointment',
        who: 'Patients',
        purpose:
          'Lets a patient book a visit with an outpatient doctor. Pick a doctor, then a date, then one of the doctor\'s available times, and book. The consultation fee is billed once the appointment is booked, and the screen takes you on to Bills to pay it.',
        image: 'patient-book-appointment',
        items: [
          { n: 1, kind: 'dropdown', label: 'Select doctor', text: 'Pick the doctor you want to see. After you pick one, a date box and the doctor\'s available times appear.' },
          { n: 2, kind: 'button', label: 'Book appointment', text: 'Books the appointment. It stays greyed out until you have picked a doctor, a date and a time.' },
        ],
        steps: [
          'Pick a doctor (1).',
          'Choose a date. You cannot pick a day in the past.',
          'Press one of the available times. Each time shows how many places are left; times marked "full" or already passed cannot be chosen.',
          'Press "Book appointment" (2). You are taken to Bills to pay the consultation fee.',
        ],
        tips: ['If a doctor does not work on the chosen day, the page says no timings are available. Pick another date or doctor.'],
      },
      {
        id: 'patient-appointments',
        title: 'My Appointments',
        menu: 'My Appointments',
        who: 'Patients',
        purpose:
          'Shows all your appointments, newest first, with the doctor and how far each has got (for example "Paid - waiting" or "Seen"). Use the two tabs for outpatient (OPD) visits and for hospital stays (IPD). Press an appointment to open it and see the medicines and lab tests prescribed.',
        image: 'patient-appointments',
        items: [
          { n: 1, kind: 'tab', label: 'Outpatient (OPD) tab', text: 'Shows your outpatient visits. The other tab, "Inpatient (IPD)", shows your hospital stays.' },
          { n: 2, kind: 'button', label: 'Appointment card (30 Nov, 10:00)', text: 'Shows the date, time and doctor of this appointment with its status. Press it to open or close the details: medicines (with the times to take them) and lab tests.' },
          { n: 3, kind: 'button', label: 'Appointment card (30 Nov, 09:00)', text: 'Another appointment in the list, with the same details. Press it to open or close it.' },
          { n: 4, kind: 'button', label: 'Appointment card (29 Nov, 11:00)', text: 'An older appointment in the list. Press it to open or close it.' },
        ],
        steps: [
          'Choose the tab you want (1).',
          'Press an appointment card (2 to 4) to see the medicines and lab tests for that visit.',
          'If a lab test shows "Report ready", a download button appears next to it so you can save the report.',
          'If there are more than 10 appointments, use the page numbers at the bottom.',
        ],
        tips: [
          'The status can be: Booked - not paid yet, Paid - waiting, In the queue, With the doctor, Seen, Cancelled, or Inpatient.',
          'A lab report can be downloaded only after the test is done.',
        ],
      },
      {
        id: 'patient-bills',
        title: 'Bills',
        menu: 'Bills',
        who: 'Patients',
        purpose:
          'Shows what you owe: consultations, medicines, lab tests and room stays, grouped by appointment. Tick the items you want to pay now and press Pay. A secure online payment window then opens to take the payment. When the payment is confirmed, the paid items disappear from the list.',
        image: 'patient-bills',
        items: [
          { n: 1, kind: 'checkbox', label: 'Select every item of this appointment', text: 'Ticks or unticks all the items in that appointment in one go.' },
          { n: 2, kind: 'checkbox', label: 'Pay this item', text: 'On every row: ticks or unticks that item. Only ticked items are paid. Everything starts ticked.' },
          { n: 3, kind: 'button', label: 'Pay ₹...', text: 'Opens the online payment window for the total of the ticked items. It reads "Select the items to pay" and is greyed out when nothing is ticked.' },
          { n: 4, kind: 'button', label: 'Refresh', text: 'Reloads your bill from the hospital, for example to see whether a new charge has been added.' },
        ],
        steps: [
          'Tick the items you want to pay (1, 2). Check "Total to pay".',
          'Press "Pay" (3). The payment window opens; follow its steps to pay.',
          'When payment is confirmed, the list updates. If something is still unpaid it stays on the screen.',
        ],
        tips: [
          'Do not close the page while "Waiting for payment" is shown.',
          'If a yellow message says your payment went through but could not be confirmed, do not pay again. Press "Retry" in that message.',
          'If the payment window cannot be opened, check your internet connection and try again.',
          'A room stay is paid in full, and the inpatient doctor\'s charge is paid with it.',
        ],
      },
    ],
  },
];
