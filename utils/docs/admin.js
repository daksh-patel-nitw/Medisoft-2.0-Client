// User guide text: Admin menu (roles and permissions, departments, role assignment, lockouts, logs).
// Every `items` list matches the numbered boxes in the screenshot of the same name (see scripts/docs-screenshots/manifests).

// Rename + Delete button pairs for department cards, numbered from `start`. Only the card order matters.
function cardButtons(start, count) {
  const items = [];
  for (let i = 0; i < count; i += 1) {
    items.push({ n: start + i * 2, kind: 'button', label: `Rename (pencil icon), card ${i + 1}`, text: 'Turns this department card into a text box so you can type a new name. Other cards have the same button.' });
    items.push({ n: start + i * 2 + 1, kind: 'button', label: `Delete (bin icon), card ${i + 1}`, text: 'Asks you to confirm, then removes this department from the list. Other cards have the same button.' });
  }
  return items;
}

const roleList = [
  ['Admin', '58/58'],
  ['Doctor', '7/7'],
  ['Laboratorist', '7/20'],
  ['Pharmacist', '8/21'],
  ['Reception 1', '7/15'],
  ['Reception 2', '1/9'],
  ['Queue Screen', '1/9'],
  ['IPD Ward', '12/25'],
  ['Biller', '6/15'],
  ['Employee', '0/0'],
];

const SEARCH_AND_TABS = (searchText) => [
  { n: 1, kind: 'button', label: 'Custom (tab)', text: 'Shows the roles your hospital created itself. This is the tab you start on.' },
  { n: 2, kind: 'button', label: 'Default (tab)', text: 'Shows the roles that come with MediSoft (Admin, Doctor, Pharmacist and so on).' },
  { n: 3, kind: 'textbox', label: 'Search roles', text: searchText },
];

const admin = {
  id: 'admin',
  title: 'Admin',
  intro: 'The Admin menu is where an administrator decides who can do what: roles and their permissions, hospital departments, which employee holds which role, locked accounts, and a record of changes.',
  screens: [
    {
      id: 'admin-role-permissions',
      title: 'Roles & Permissions',
      menu: 'Admin > Roles & Permissions',
      who: 'Administrator',
      purpose: 'A role is a named set of permissions, such as "Pharmacist". Each employee is given one role and can only open the screens that role allows. This screen lists the roles on the left and shows the selected role\'s permissions on the right. It opens on the Custom tab, which is empty until you create your own roles.',
      image: 'admin-role-permissions',
      items: [
        ...SEARCH_AND_TABS('Type part of a role name to narrow the list.'),
        { n: 4, kind: 'button', label: 'New role', text: 'Starts a new custom role. The page on the right changes to a form where you name the role and tick its permissions (see the next screen). It only appears on the Custom tab and only if you have permission to create roles.' },
      ],
      steps: [
        'Press Custom (1) or Default (2) to choose which list to look at.',
        'Type in Search roles (3) to find a role quickly, then press a role to see its permissions on the right.',
        'Press New role (4) to create a role of your own.',
      ],
      tips: ['Until you press a role, the right-hand side only says "Select a role to see its permissions".'],
    },
    {
      id: 'admin-role-default',
      title: 'Roles & Permissions - Default roles',
      menu: 'Admin > Roles & Permissions',
      who: 'Administrator',
      purpose: 'The Default tab lists the roles that come with MediSoft. Pressing one shows its permissions on the right, grouped by area (Admin, Doctor, Laboratory, Pharmacy, Payment, Reception, Room). The picture shows the Admin role. See the first Roles & Permissions entry for the tabs and search box.',
      image: 'admin-role-default',
      items: [
        ...SEARCH_AND_TABS('Type part of a role name to narrow the list.'),
        ...roleList.map(([name, count], i) => ({
          n: 4 + i,
          kind: 'button',
          label: `Role: ${name} (${count})`,
          text: name === 'Admin'
            ? 'Press to see this role. The two numbers show how many permissions are ticked out of those listed for it. Admin has full access and is view only, so it cannot be edited.'
            : name === 'Employee'
              ? 'Press to see this role. 0/0 means it has no permissions: a plain employee without a work role can open nothing but Profile.'
              : `Press to see this role. The numbers (${count}) show how many permissions are ticked out of those listed for it.`,
        })),
        { n: 14, kind: 'button', label: 'Permission group: Admin (15/15)', text: 'A grouped row of permissions for the Admin screens. The arrow on the right opens it to show each permission; the ticks are greyed out because Admin is view only.' },
        { n: 15, kind: 'button', label: 'Permission group: Doctor (7/7)', text: 'Permissions for the Doctor screens. Press the row to open or close it.' },
        { n: 16, kind: 'button', label: 'Permission group: Laboratory (5/5)', text: 'Permissions for the Laboratory screens. Press the row to open or close it.' },
        { n: 17, kind: 'button', label: 'Permission group: Pharmacy (6/6)', text: 'Permissions for the Pharmacy screens. Press the row to open or close it.' },
        { n: 18, kind: 'button', label: 'Permission group: Payment (6/6)', text: 'Permissions for billing and payments. Press the row to open or close it.' },
        { n: 19, kind: 'button', label: 'Permission group: Reception (9/9)', text: 'Permissions for the Reception screens. Press the row to open or close it.' },
        { n: 20, kind: 'button', label: 'Permission group: Room (10/10)', text: 'Permissions for the Room and admission screens. Press the row to open or close it.' },
      ],
      steps: [
        'Press Default (2).',
        'Press the role you want to look at in the list (4 to 13).',
        'Press a permission group on the right (14 to 20) to open it and see the individual permissions.',
        'To change a default role other than Admin, press Edit next to its name, tick or untick permissions and press Save.',
      ],
      tips: [
        'Default roles keep their name: they cannot be renamed or deleted. Their permissions can be changed, except for Admin.',
        'Admin is marked "Default - view only". It always has full access so that the hospital can never lock itself out.',
        'Changing a default role changes access for everyone who holds that role.',
      ],
    },
    {
      id: 'admin-role-new',
      title: 'Roles & Permissions - Create a custom role',
      menu: 'Admin > Roles & Permissions',
      who: 'Administrator (needs the permission to create roles)',
      purpose: 'Step 2 of creating a role. After pressing New role you name the role and tick what it may do. The same form, with the role name locked, is used when you edit an existing role. See the first Roles & Permissions entry for the left-hand side.',
      image: 'admin-role-new',
      items: [
        ...SEARCH_AND_TABS('Type part of a role name to narrow the list of custom roles.'),
        { n: 4, kind: 'button', label: 'New role (greyed out)', text: 'Greyed out while you are already creating a role.' },
        { n: 5, kind: 'textbox', label: 'Role name', text: 'Type a name for the role. Use letters and spaces only; numbers and signs are refused. A name already in use is refused when you save.' },
        { n: 6, kind: 'button', label: 'Cancel', text: 'Throws away what you entered and returns to the normal view.' },
        { n: 7, kind: 'button', label: 'Save', text: 'Creates the role. It stays greyed out until the role has a valid name and at least one permission is ticked.' },
        { n: 8, kind: 'button', label: 'Permission group: Admin (0/15)', text: 'Tick the box at the left to give every permission in this group, or press the row to open it and tick them one by one.' },
        { n: 9, kind: 'button', label: 'Permission group: Doctor (0/7)', text: 'Permissions for the Doctor screens. Tick the whole group or open it for single permissions.' },
        { n: 10, kind: 'button', label: 'Permission group: Laboratory (0/5)', text: 'Permissions for the Laboratory screens. Tick the whole group or open it for single permissions.' },
        { n: 11, kind: 'button', label: 'Permission group: Pharmacy (0/6)', text: 'Permissions for the Pharmacy screens. Tick the whole group or open it for single permissions.' },
        { n: 12, kind: 'button', label: 'Permission group: Payment (0/6)', text: 'Permissions for billing and payments. Tick the whole group or open it for single permissions.' },
        { n: 13, kind: 'button', label: 'Permission group: Reception (0/9)', text: 'Permissions for the Reception screens. Tick the whole group or open it for single permissions.' },
        { n: 14, kind: 'button', label: 'Permission group: Room (0/10)', text: 'Permissions for the Room and admission screens. Tick the whole group or open it for single permissions.' },
      ],
      steps: [
        'Press New role on the Custom tab.',
        'Type the role name (5).',
        'Open the groups (8 to 14) and tick only the permissions this role needs. The small number on each row counts what is ticked.',
        'Press Save (7). The new role appears in the Custom list. Press Cancel (6) to give up instead.',
        'To give the role to someone, go to Admin > Manage Roles.',
      ],
      tips: [
        'Give a role only the permissions it really needs.',
        'Deleting a custom role (the bin icon next to its name) cannot be undone, and it is refused while any employee still holds that role.',
        'Editing a role changes access for everyone who holds it, the next time they sign in or load a page.',
      ],
    },
    {
      id: 'admin-departments',
      title: 'Departments',
      menu: 'Admin > Departments',
      who: 'Administrator',
      purpose: 'The list of hospital departments (for example Cardiology). Departments are chosen when you give an employee a role and they are used by the queue and department screens. Each department is a card. The page title shows how many there are.',
      image: 'admin-departments',
      items: [
        { n: 1, kind: 'textbox', label: 'Search departments', text: 'Type part of a name to filter the cards below.' },
        { n: 2, kind: 'button', label: 'Add New Department', text: 'Adds an empty card where you can type the new name (see the next screen).' },
        ...cardButtons(3, 5),
      ],
      steps: [
        'Type in Search departments (1) to find a card.',
        'Press Add New Department (2) to create one.',
        'Press the pencil on a card (3, 5, 7, 9, 11) to rename it, or the bin (4, 6, 8, 10, 12) to delete it.',
      ],
      tips: [
        'Deleting a department cannot be undone. A confirmation question appears first.',
        'Buttons only appear if you have the permission for that action, so you may see fewer than shown here.',
        'Only the first few cards are numbered in the picture. Every card has its own Rename and Delete buttons.',
      ],
    },
    {
      id: 'admin-dept-add',
      title: 'Departments - Add a department',
      menu: 'Admin > Departments',
      who: 'Administrator',
      purpose: 'Step 2 of adding a department. A new empty card appears at the start of the list with a text box. See the first Departments entry for the search box and the other cards.',
      image: 'admin-dept-add',
      items: [
        { n: 1, kind: 'textbox', label: 'Search departments', text: 'Type part of a name to filter the cards.' },
        { n: 2, kind: 'button', label: 'Add New Department (greyed out)', text: 'Greyed out while a new card is already open.' },
        { n: 3, kind: 'textbox', label: 'Department name', text: 'Type the new department name. Use letters, numbers and spaces only; other signs are refused. Press Enter to save or Escape to cancel.' },
        { n: 4, kind: 'button', label: 'Save (tick icon)', text: 'Adds the department. It stays greyed out until the name is valid.' },
        { n: 5, kind: 'button', label: 'Cancel (cross icon)', text: 'Closes the empty card without adding anything.' },
        ...cardButtons(6, 5),
      ],
      steps: [
        'Type the name in Department name (3).',
        'Press the tick (4) or Enter. The department is added to the list.',
        'Press the cross (5) if you changed your mind.',
      ],
      tips: ['If the name is refused, for example because it already exists, a message appears and the card stays open so you can correct it.'],
    },
    {
      id: 'admin-dept-rename',
      title: 'Departments - Rename a department',
      menu: 'Admin > Departments',
      who: 'Administrator',
      purpose: 'Step 2 of renaming. After pressing the pencil on a card, that card turns into a text box holding the current name. The other cards stay as they are. See the first Departments entry for the rest.',
      image: 'admin-dept-rename',
      items: [
        { n: 1, kind: 'textbox', label: 'Search departments', text: 'Type part of a name to filter the cards.' },
        { n: 2, kind: 'button', label: 'Add New Department', text: 'Adds a new empty card for another department.' },
        { n: 3, kind: 'textbox', label: 'Department name', text: 'Change the name here. Use letters, numbers and spaces only. Press Enter to save or Escape to cancel.' },
        { n: 4, kind: 'button', label: 'Save (tick icon)', text: 'Saves the new name. It stays greyed out while the name is empty or has unwanted signs.' },
        { n: 5, kind: 'button', label: 'Cancel (cross icon)', text: 'Leaves the name as it was.' },
        ...cardButtons(6, 4),
      ],
      steps: [
        'Press the pencil on the card you want to rename.',
        'Type the new name (3).',
        'Press the tick (4) or Enter to save, or the cross (5) to cancel.',
      ],
      tips: ['If you save the same name as before, nothing changes. A name that clashes with another department is refused with a message.'],
    },
    {
      id: 'admin-roles',
      title: 'Manage Roles',
      menu: 'Admin > Manage Roles',
      who: 'Administrator',
      purpose: 'Gives an employee a role and a department so they can start working, and takes the role away again. It has two tabs: Assign New Role (shown here) and View Active Roles. The employee list on this tab only has employees who do not hold a role yet.',
      image: 'admin-roles',
      items: [
        { n: 1, kind: 'tab', label: 'Assign New Role (tab)', text: 'The form for giving a role to an employee. The other tab, View Active Roles, lists employees who already have a role, can be filtered by role, and has a Revoke button on every row.' },
        { n: 2, kind: 'dropdown', label: 'Employee ID', text: 'Pick the employee by ID. Picking one fills in the name and mobile number in the grey box.' },
        { n: 3, kind: 'dropdown', label: 'Search by Name', text: 'Or pick the employee by name. It works the same as Employee ID.' },
        { n: 4, kind: 'dropdown', label: 'Select Role', text: 'Pick the role to give. Roles are made under Admin > Roles & Permissions.' },
        { n: 5, kind: 'dropdown', label: 'Select Department', text: 'Pick the department this employee works in. If the list is empty, add departments first under Admin > Departments.' },
        { n: 6, kind: 'button', label: 'Grant Access', text: 'Saves the role and department for the selected employee. If anything is missing you get a message asking you to select it.' },
      ],
      steps: [
        'Pick the employee with Employee ID (2) or Search by Name (3). Check the details in the grey box.',
        'Pick the Role (4) and the Department (5).',
        'Press Grant Access (6). The employee moves to the View Active Roles tab.',
        'To remove a role, open View Active Roles, optionally filter by role, and press Revoke on the employee\'s row, then confirm.',
      ],
      tips: [
        'Revoke takes the role and the department away at once. The employee goes back to a plain Employee account with no permissions, until you grant a role again.',
        'Role changes affect what the person can open the next time a page loads, so ask them to refresh or sign in again if the menu has not changed.',
      ],
    },
    {
      id: 'admin-lockouts',
      title: 'Lockouts',
      menu: 'Admin > Lockouts',
      who: 'Administrator',
      purpose: 'Controls which employee accounts may sign in. The first tab, Locked Employees, lists accounts that are currently locked and lets you unlock them. A second tab, Lock Employee, appears for administrators who may change lockouts: it lists all employee accounts and lets you lock one. This picture shows the Locked Employees tab with nobody locked.',
      image: 'admin-lockouts',
      items: [
        { n: 1, kind: 'tab', label: 'Locked Employees (tab)', text: 'Lists locked employees with their name, ID, role and department, and an Unlock button on every row. Shows "No locked-out employees." when nobody is locked.' },
        { n: 2, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many rows to show at a time: 5 or 7.' },
        { n: 3, kind: 'button', label: 'Previous page (left arrow)', text: 'Shows the previous rows. Greyed out on the first page.' },
        { n: 4, kind: 'button', label: 'Next page (right arrow)', text: 'Shows the next rows. Greyed out on the last page.' },
      ],
      steps: [
        'To let someone back in: on Locked Employees press Unlock on their row and confirm the question.',
        'To lock someone: open the Lock Employee tab, find them with "Search by name or ID", press Lock on their row and confirm.',
      ],
      tips: [
        'A locked employee cannot sign in until you unlock them. Lock only when needed, for example when a person has left or an account may be misused.',
        'You cannot lock your own account, and an account that is already locked shows no Lock button.',
        'Patients are unlocked by reception, under Reception > Patient Lockouts, not here.',
      ],
    },
    {
      id: 'admin-logs',
      title: 'Logs',
      menu: 'Admin > Logs',
      who: 'Administrator (needs the permission to view logs)',
      purpose: 'A record of who changed what and when, newest first, for example a new department, a changed role or an unlock. Use it to answer "who did this?". It is read-only: nothing here can be edited. The table shows When, By (the member ID), Action, Entity (what kind of thing changed), Record id and IP address.',
      image: 'admin-logs',
      items: [
        { n: 1, kind: 'textbox', label: 'Changed by (member ID)', text: 'Type a member ID (up to 7 letters or digits) to see only that person\'s changes.' },
        { n: 2, kind: 'dropdown', label: 'Action', text: 'Show only one kind of change: CREATE (something added), UPDATE (something changed) or DELETE (something removed). The default is all actions.' },
        { n: 3, kind: 'dropdown', label: 'Entity', text: 'Show only changes to one kind of record. The list contains the kinds found in the log. The default is all entities.' },
        { n: 4, kind: 'dropdown', label: 'Rows per page', text: 'Choose how many entries to show at a time: 10, 20 or 50.' },
        { n: 5, kind: 'button', label: 'Previous page (left arrow)', text: 'Shows newer entries. Greyed out on the first page.' },
        { n: 6, kind: 'button', label: 'Next page (right arrow)', text: 'Shows older entries. Greyed out on the last page.' },
      ],
      steps: [
        'Use Changed by (1), Action (2) and Entity (3) alone or together to narrow the list.',
        'Press View at the end of a row to open its details: when, by whom, and what the record looked like Before and After the change.',
        'Move through the pages with the arrows (5, 6).',
      ],
      tips: [
        'The log only records changes. It cannot be deleted or edited from this screen.',
        'Details may include personal information, so share them only with people who need to see them.',
      ],
    },
  ],
};

export default admin;
