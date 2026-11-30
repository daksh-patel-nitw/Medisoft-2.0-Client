// User guide text for the Reception menu. Items match scripts/docs-screenshots/manifests/<image>.json 1:1.

const personalItems = (who) => [
  { n: 1, kind: 'textbox', label: 'First name', text: `The ${who}'s first name (required). Letters, spaces, apostrophes and hyphens only.` },
  { n: 2, kind: 'textbox', label: 'Middle name', text: 'Optional. Leave it empty if there is none.' },
  { n: 3, kind: 'textbox', label: 'Last name', text: 'Last name (required). Letters, spaces, apostrophes and hyphens only.' },
  { n: 4, kind: 'radio', label: 'Gender: Male', text: 'Tick this if the gender is male. One gender must be chosen.' },
  { n: 5, kind: 'radio', label: 'Gender: Female', text: 'Tick this if the gender is female.' },
  { n: 6, kind: 'radio', label: 'Gender: Other', text: 'Tick this for any other gender.' },
  { n: 7, kind: 'date', label: 'Date of birth', text: 'Pick or type the date of birth (required). It cannot be in the future or before 1900.' },
  { n: 8, kind: 'dropdown', label: 'Country', text: 'Pick the country. It starts as India (+91). The mobile number and PIN code are checked against the country you pick.' },
  { n: 9, kind: 'textbox', label: 'Mobile', text: 'Mobile number without the country code (required). For India it must be 10 digits starting with 6, 7, 8 or 9.' },
  { n: 10, kind: 'textbox', label: 'Email', text: `The ${who}'s email address (required). Their sign-in details are sent to this address, and an email already in use is not accepted.` },
  { n: 11, kind: 'textbox', label: 'Address', text: 'Street address (required). Letters, numbers, spaces, commas, full stops and hyphens only.' },
  { n: 12, kind: 'textbox', label: 'City', text: 'City name (required). Letters only, no spaces.' },
  { n: 13, kind: 'textbox', label: 'PIN code', text: 'Postal code (required). For India it is 6 digits.' },
];

export default {
  id: 'reception',
  title: 'Reception',
  intro:
    'Reception is where new patients and staff are registered, appointments are booked, arriving patients are checked in, and records are corrected. It also holds the waiting-room board and the desk for consultation bills.',
  screens: [
    {
      id: 'reception-register-patient',
      title: 'Register Patient',
      menu: 'Reception > Register Patient',
      who: 'Reception staff',
      purpose:
        'Use this screen to add a new patient to the hospital. Fill in the details and press Register Patient. A patient ID is created and a message with the new ID appears at the top of the screen. The patient is emailed their sign-in details.',
      image: 'reception-register-patient',
      items: [
        ...personalItems('patient'),
        { n: 14, kind: 'textbox', label: 'Allergies (optional)', text: 'Any known allergies. Optional; letters, spaces, apostrophes and hyphens only.' },
        { n: 15, kind: 'textbox', label: 'Existing conditions (optional)', text: 'Medical conditions the patient already has. Optional; same letter rules.' },
        { n: 16, kind: 'textbox', label: 'Other notes (optional)', text: 'Anything else the doctor should know. Optional; same letter rules.' },
        { n: 17, kind: 'button', label: 'Register Patient', text: 'Checks the form and saves the patient. Any box with a problem shows a red message and nothing is saved until it is fixed. After a successful save the form empties, but the country stays so you can register the next person.' },
      ],
      steps: [
        'Type the first, middle (optional) and last name (1)-(3).',
        'Tick the gender (4)-(6) and pick the date of birth (7).',
        'Check the country (8), then type the mobile number (9), email (10), address (11), city (12) and PIN code (13).',
        'Add allergies, conditions or notes if you know them (14)-(16).',
        'Press Register Patient (17) and note the new patient ID shown in the message.',
      ],
      tips: [
        'The email must not already belong to another account.',
        'The patient ID is created by the system; you cannot choose it.',
        'You can correct mistakes later in Edit Members.',
      ],
    },
    {
      id: 'reception-register-employee',
      title: 'Register Employee',
      menu: 'Reception > Register Employee',
      who: 'Reception staff',
      purpose:
        'Use this screen to add a new member of staff. It has the same personal details as patient registration but no medical boxes. A login is created straight away and a temporary password is emailed to the employee. Other details, such as degree and college for a doctor, are filled in by the employee after their first sign-in.',
      image: 'reception-register-employee',
      items: [
        ...personalItems('employee'),
        { n: 14, kind: 'button', label: 'Register Employee', text: 'Checks the form and saves the employee. A message with the new employee ID appears, and the form empties for the next person.' },
      ],
      steps: [
        'Fill in the name, gender and date of birth (1)-(7).',
        'Check the country (8), then type the mobile number, email, address, city and PIN code (9)-(13).',
        'Press Register Employee (14) and note the new ID in the message.',
        'Tell the employee to look in their email for the sign-in details.',
      ],
      tips: [
        'The email must be correct, because the temporary password is sent there.',
        'The email must not already belong to another account.',
        'To fix a wrong detail later, use Edit Members, Employees tab.',
      ],
    },
    {
      id: 'reception-book-appointment',
      title: 'Book Appointment - find the patient',
      menu: 'Reception > Book Appointment',
      who: 'Reception staff',
      purpose:
        'Step 1 of 2 for booking a visit. First find the patient using the three search boxes. Typing in any one box shows matching patients; picking one fills the other two. The Next button stays greyed out until a patient is picked.',
      image: 'reception-book-appointment',
      items: [
        { n: 1, kind: 'dropdown', label: 'Search Patient - Mobile', text: 'Start typing the patient\'s mobile number and pick the match from the list.' },
        { n: 2, kind: 'dropdown', label: 'Search Patient - Name', text: 'Start typing the patient\'s name and pick the match from the list.' },
        { n: 3, kind: 'dropdown', label: 'Search Patient - ID', text: 'Start typing the patient ID and pick the match from the list.' },
        { n: 4, kind: 'button', label: 'Next', text: 'Goes on to choosing the doctor and time. It is disabled (grey) until a patient has been picked in one of the three boxes above.' },
      ],
      steps: [
        'Type in one of the boxes (1)-(3) and pick the patient from the list. The other two boxes fill in by themselves.',
        'Press Next (4) once it turns active.',
      ],
      tips: ['If the patient is not in the list, register them first under Register Patient.'],
    },
    {
      id: 'reception-book-3',
      title: 'Book Appointment - choose doctor and date',
      menu: 'Reception > Book Appointment',
      who: 'Reception staff',
      purpose:
        'Step 2 of 2 (see "Book Appointment - find the patient"). The patient\'s name, ID and mobile are shown at the top. Pick a doctor, then a date. Here the doctor is chosen but no date yet, so the Book Appointment button is still disabled.',
      image: 'reception-book-3',
      items: [
        { n: 1, kind: 'button', label: 'Change patient', text: 'Goes back to the patient search so you can pick someone else.' },
        { n: 2, kind: 'dropdown', label: 'Select doctor', text: 'Pick an outpatient doctor. Each doctor is shown with their department and consultation fee in rupees (₹). Doctors the patient already has an appointment with are not listed.' },
        { n: 3, kind: 'date', label: 'Select date', text: 'Pick the visit date. It appears once a doctor is chosen, and past dates cannot be chosen.' },
        { n: 4, kind: 'button', label: 'Book Appointment', text: 'Saves the booking. It stays disabled until a doctor, a date and a time slot are all chosen.' },
      ],
      steps: [
        'Pick the doctor (2).',
        'Pick the date (3). The available times then appear (see the next screen).',
        'Pick a time and press Book Appointment (4).',
      ],
      tips: ['Press Change patient (1) if you picked the wrong person. Nothing is booked until you press Book Appointment.'],
    },
    {
      id: 'reception-book-4',
      title: 'Book Appointment - pick a time',
      menu: 'Reception > Book Appointment',
      who: 'Reception staff',
      purpose:
        'The doctor and date are chosen, so the doctor\'s free times are shown as buttons. Each button shows the time and how many places are left at that time. Pick one and the Book Appointment button becomes active.',
      image: 'reception-book-4',
      items: [
        { n: 1, kind: 'button', label: 'Change patient', text: 'Goes back to the patient search. The doctor and date you chose are not kept.' },
        { n: 2, kind: 'dropdown', label: 'Select doctor', text: 'The chosen doctor. Changing the doctor clears the date and time so you pick them again.' },
        { n: 3, kind: 'date', label: 'Select date', text: 'The chosen date. Changing it loads that day\'s times.' },
        { n: 4, kind: 'button', label: 'Time slot 09:00 (4 left)', text: 'A free time. "4 left" means four more patients can still be booked at this time. Click it to select it.' },
        { n: 5, kind: 'button', label: 'Time slot 15:00 (3 left)', text: 'Another free time with "3 left". A slot marked "full" or a time that has already passed is greyed out and cannot be chosen.' },
        { n: 6, kind: 'button', label: 'Book Appointment', text: 'Books the patient for the selected doctor, date and time. After a successful booking you return to the patient search for the next patient.' },
      ],
      steps: [
        'Pick a time button (4) or (5). The chosen one turns solid.',
        'Press Book Appointment (6).',
        'Wait for the confirmation message, then search for the next patient if needed.',
      ],
      tips: [
        'If no times are shown, the doctor has no free time that day. Try another date.',
        'Times are the doctor\'s own clock times.',
        'A cancelled appointment is removed from Today\'s Appointments and the patient is emailed.',
      ],
    },
    {
      id: 'reception-appointments',
      title: "Today's Appointments",
      menu: "Reception > Today's Appointments",
      who: 'Reception staff',
      purpose:
        'Shows everyone booked for today in your own department, with time, patient, mobile and doctor. When a patient arrives, press Take Vitals to check them in. You can also cancel an appointment here. The picture shows the empty list, so the row buttons are drawn from a booked row.',
      image: 'reception-appointments',
      items: [
        { n: 1, kind: 'button', label: 'Take vitals', text: 'On every row: Opens the vitals box for that patient. Confirming it marks the patient as arrived and sends them to the doctor\'s queue.' },
        { n: 2, kind: 'button', label: 'Cancel appointment (bin icon)', text: 'On every row: Cancels that appointment after you confirm. The patient is emailed.' },
        { n: 3, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many rows to show on a page (10 or 20).' },
        { n: 4, kind: 'button', label: 'Previous page', text: 'Goes to the previous page of the list.' },
        { n: 5, kind: 'button', label: 'Next page', text: 'Goes to the next page of the list.' },
      ],
      steps: [
        'Find the patient in the list.',
        'Press Take Vitals (1) when they arrive and fill in the box (see "Take Vitals").',
        'To cancel instead, press the bin icon (2) and confirm.',
      ],
      tips: [
        'Cancelling cannot be undone. The patient would have to be booked again.',
        'Once vitals are saved, the patient leaves this list and joins the doctor\'s queue.',
        'If your account has no department, the list stays empty.',
      ],
    },
    {
      id: 'reception-vitals',
      title: 'Take Vitals',
      menu: "Reception > Today's Appointments",
      who: 'Reception staff',
      purpose:
        'A box that opens from Today\'s Appointments when you press Take Vitals. Record the patient\'s weight and height and tick any pre-consultation questions that apply. Confirming marks the patient as arrived.',
      image: 'reception-vitals',
      items: [
        { n: 1, kind: 'textbox', label: 'Weight (kg)', text: 'The patient\'s weight in kilograms (required). Must be a number above 0, for example 72.5.' },
        { n: 2, kind: 'textbox', label: 'Height (cm)', text: 'The patient\'s height in centimetres (required). Must be a number above 0.' },
        { n: 3, kind: 'checkbox', label: 'Checklist: Joint Pain', text: 'Tick if the patient says yes to this question. The checklist depends on the doctor.' },
        { n: 4, kind: 'checkbox', label: 'Checklist: Back Pain', text: 'Tick if the patient says yes to this question.' },
        { n: 5, kind: 'checkbox', label: 'Checklist: Recent Injury', text: 'Tick if the patient says yes. Leave all boxes empty if none apply.' },
        { n: 6, kind: 'button', label: 'Cancel', text: 'Closes the box without saving. The patient stays in the list.' },
        { n: 7, kind: 'button', label: 'Confirm Arrival', text: 'Saves the vitals and confirms the patient has arrived. If weight or height is empty or not above 0, a red message shows and nothing is saved.' },
      ],
      steps: [
        'Type the weight (1) and height (2).',
        'Ask the patient the listed questions and tick the ones answered yes (3)-(5).',
        'Press Confirm Arrival (7).',
      ],
      tips: [
        'The box only closes with Cancel or Confirm Arrival. Clicking outside it does nothing.',
        'After confirming, the patient moves on to the doctor\'s queue and disappears from this list.',
        'The checklist questions change with the doctor. A doctor with no questions shows none.',
      ],
    },
    {
      id: 'reception-vitals-done',
      title: "Today's Appointments - after check-in",
      menu: "Reception > Today's Appointments",
      who: 'Reception staff',
      purpose:
        'What the list looks like once the patient has been checked in. A green message says the appointment was confirmed, and the patient is no longer listed here because they have joined the doctor\'s queue. This picture shows the list after the only booked patient was checked in.',
      image: 'reception-vitals-done',
      items: [
        { n: 1, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many rows to show on a page (10 or 20).' },
        { n: 2, kind: 'button', label: 'Previous page', text: 'Goes to the previous page. Disabled when there is only one page.' },
        { n: 3, kind: 'button', label: 'Next page', text: 'Goes to the next page. Disabled when there is only one page.' },
      ],
      steps: [
        'Check that the confirmation message appears.',
        'Look at the Queue Screen to see the patient waiting for the doctor.',
        'Carry on with the next patient in the list.',
      ],
      tips: ['"No booked patients for today" means nobody is left to check in.'],
    },
    {
      id: 'reception-queue',
      title: 'Queue Screen',
      menu: 'Reception > Queue Screen',
      who: 'Reception staff (shown on a waiting-room TV)',
      purpose:
        'A large board for the waiting room showing your department. Each doctor has a card with who is being seen now ("Now serving") and who is next in line, in order. The board has the clock at the top and refreshes by itself. Use full screen to show it on a TV.',
      image: 'reception-queue',
      items: [
        { n: 1, kind: 'button', label: 'Full screen', text: 'Fills the whole screen with the board for a waiting-room TV. Press it again, or Esc, to leave full screen. It is only shown if your browser allows full screen.' },
      ],
      steps: [
        'Open the Queue Screen on the waiting-room computer.',
        'Press Full screen (1).',
        'Leave it open. Patients checked in at reception appear under their doctor.',
      ],
      tips: [
        'The board only reads the queue. Nothing on it can be changed.',
        'If nobody is waiting it shows "No patients in the queue".',
        'It shows your own department only.',
      ],
    },
    {
      id: 'reception-lockouts',
      title: 'Patient Lockouts',
      menu: 'Reception > Patient Lockouts',
      who: 'Reception staff',
      purpose:
        'Lists patients whose account was locked, for example after too many wrong passwords. Unlock a patient here once you are sure it is really them.',
      image: 'reception-lockouts',
      items: [
        { n: 1, kind: 'button', label: 'Unlock', text: 'On every row: Unlocks that patient\'s account after you confirm the name and ID in the question that appears.' },
        { n: 2, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many rows to show on a page.' },
        { n: 3, kind: 'button', label: 'Previous page', text: 'Goes to the previous page.' },
        { n: 4, kind: 'button', label: 'Next page', text: 'Goes to the next page.' },
      ],
      steps: [
        'Find the patient by name or ID.',
        'Press Unlock (1).',
        'Check the name and ID in the question, then confirm.',
      ],
      tips: [
        'Only unlock after you have confirmed the person\'s identity.',
        'An empty list ("No locked-out patients") means nobody needs help.',
      ],
    },
    {
      id: 'reception-members',
      title: 'Edit Members',
      menu: 'Reception > Edit Members',
      who: 'Reception staff',
      purpose:
        'Lists all patients or all employees so you can correct their details, for example a wrong name, date of birth or phone number. Switch between the two lists with the tabs, search, then press Edit on a row.',
      image: 'reception-members',
      items: [
        { n: 1, kind: 'tab', label: 'Patients tab', text: 'Shows the patients list. The Employees tab beside it shows staff instead.' },
        { n: 2, kind: 'textbox', label: 'Search by name, ID or mobile', text: 'Type part of a name, an ID or a mobile number to narrow the list. Letters and numbers only. The list updates after a short pause.' },
        { n: 3, kind: 'button', label: 'Edit', text: 'On every row: Opens the edit box for that person.' },
        { n: 4, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many rows to show on a page.' },
        { n: 5, kind: 'button', label: 'Previous page', text: 'Goes to the previous page.' },
        { n: 6, kind: 'button', label: 'Next page', text: 'Goes to the next page.' },
      ],
      steps: [
        'Pick the Patients or Employees tab (1).',
        'Type in the search box (2) to find the person.',
        'Press Edit (3) on their row and make the change (see "Edit Member").',
      ],
      tips: ['Switching tabs starts a fresh list with an empty search.'],
    },
    {
      id: 'reception-member-edit',
      title: 'Edit Member',
      menu: 'Reception > Edit Members',
      who: 'Reception staff',
      purpose:
        'A box that opens from Edit Members. Change only what is wrong and press Save; only the boxes you changed are sent. This picture shows a patient. An employee\'s box has Degree and College in place of the medical and body measurement boxes.',
      image: 'reception-member-edit',
      items: [
        { n: 1, kind: 'textbox', label: 'First name', text: 'First name (required). Letters, spaces, apostrophes and hyphens only.' },
        { n: 2, kind: 'textbox', label: 'Middle name', text: 'Middle name. Same letter rules.' },
        { n: 3, kind: 'textbox', label: 'Last name', text: 'Last name (required). Same letter rules.' },
        { n: 4, kind: 'date', label: 'Date of birth', text: 'Date of birth. It cannot be in the future or before 1900.' },
        { n: 5, kind: 'dropdown', label: 'Gender', text: 'Pick Male, Female or Other.' },
        { n: 6, kind: 'dropdown', label: 'Country', text: 'The country. Changing it re-checks the mobile number and postal code against that country.' },
        { n: 7, kind: 'textbox', label: 'Mobile', text: 'Mobile number without the country code, checked for the chosen country.' },
        { n: 8, kind: 'textbox', label: 'Email', text: 'Email address (required). It must not belong to another account.' },
        { n: 9, kind: 'textbox', label: 'Address', text: 'Address (required). Letters, numbers, spaces, commas, full stops and hyphens only.' },
        { n: 10, kind: 'textbox', label: 'City', text: 'City (required). Letters only.' },
        { n: 11, kind: 'textbox', label: 'PIN code', text: 'Postal code, checked for the chosen country.' },
        { n: 12, kind: 'textbox', label: 'Allergy', text: 'Patient\'s allergies. Optional; leave empty to clear it.' },
        { n: 13, kind: 'textbox', label: 'Medical conditions', text: 'Patient\'s existing conditions. Optional.' },
        { n: 14, kind: 'textbox', label: 'Others', text: 'Other notes about the patient. Optional.' },
        { n: 15, kind: 'textbox', label: 'Weight (kg)', text: 'Patient\'s weight in kilograms. Optional; if filled it must be a number above 0.' },
        { n: 16, kind: 'textbox', label: 'Height (cm)', text: 'Patient\'s height in centimetres. Optional; if filled it must be a number above 0.' },
        { n: 17, kind: 'button', label: 'Cancel', text: 'Closes the box without saving anything.' },
        { n: 18, kind: 'button', label: 'Save', text: 'Saves the changes. Nothing happens if you changed nothing or a box shows a red message. After saving, the list refreshes.' },
      ],
      steps: [
        'Change the wrong boxes only.',
        'Fix any box that shows a red message.',
        'Press Save (18), or Cancel (17) to leave without changing anything.',
      ],
      tips: [
        'The box only closes with Cancel or Save. Clicking outside it does nothing.',
        'Changing the country, mobile or PIN code saves all three together.',
        'The old value is overwritten. Note the old value first if you may need it back.',
      ],
    },
    {
      id: 'reception-bills',
      title: 'Consultation Bills',
      menu: 'Reception > Consultation Bills',
      who: 'Reception staff',
      purpose:
        'The desk for collecting doctor consultation (outpatient) charges. Step 1 is finding the patient with the same three search boxes used for booking. After you press Next you see that patient\'s unpaid consultation bills. That next view is the shared billing desk, described in the Billing section of this guide.',
      image: 'reception-bills',
      items: [
        { n: 1, kind: 'dropdown', label: 'Search Patient - Mobile', text: 'Start typing the patient\'s mobile number and pick the match from the list.' },
        { n: 2, kind: 'dropdown', label: 'Search Patient - Name', text: 'Start typing the patient\'s name and pick the match from the list.' },
        { n: 3, kind: 'dropdown', label: 'Search Patient - ID', text: 'Start typing the patient ID and pick the match from the list.' },
        { n: 4, kind: 'button', label: 'Next', text: 'Opens that patient\'s bills. It stays disabled until a patient is picked.' },
      ],
      steps: [
        'Type in one of the boxes (1)-(3) and pick the patient.',
        'Press Next (4).',
        'Continue on the billing desk. See the Billing section for how to select items and confirm payment.',
      ],
      tips: ['Confirming a payment marks the selected bills as paid, so check the amount in rupees (₹) with the patient first.'],
    },
  ],
};
