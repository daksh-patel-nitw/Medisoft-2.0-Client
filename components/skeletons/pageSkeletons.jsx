import { Box, Stack } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { Bar, Buttons, CardGrid, Fields, Line, List, Panel, Shell, SlotGrid, Split, Table, Tabs, Toolbar } from './blocks';

/**
 * One skeleton per page, shaped like that page (read from the page's real layout), kept here and not inside the pages:
 * when a menu item is clicked the app already knows WHICH page is opening, so it shows that page's skeleton while the
 * page loads. A page that is not listed gets no skeleton at all (the slim top bar only) - never another page's.
 *
 * Add a page: add its path and what its layout is made of. Keep to plain blocks from ./blocks (no text of any kind).
 */

// ---- layouts several pages share ----------------------------------------------------------------------------------

/** A search box (and filters) over a table: the manage / list pages. */
const searchTable = ({ fields = 1, buttons = 0, cols = 6, rows = 8 } = {}) => (
  <Panel>
    <Toolbar fields={fields} buttons={buttons} />
    <Table cols={cols} rows={rows} />
  </Panel>
);

/** Tabs, then a search box over a table. */
const tabbedTable = ({ tabs = 2, search = true, cols = 6, rows = 7 } = {}) => (
  <Panel>
    <Tabs count={tabs} />
    {search && <Toolbar fields={1} />}
    <Table cols={cols} rows={rows} />
  </Panel>
);

/** Find a member first (a few search boxes and a button): the billing desks and the "pick a patient" pages. */
const finder = ({ heading = false, tabs = 0 } = {}) => (
  <Panel>
    {tabs > 0 && <Tabs count={tabs} />}
    {heading && <Line w={200} h={32} sx={{ mb: 2 }} />}
    <Fields count={3} columns={3} />
    <Buttons />
  </Panel>
);

/** A registration form: a grid of boxes and one button at the bottom. */
const gridForm = ({ count, columns = 3 }) => (
  <Panel sx={{ minHeight: 420 }}>
    <Fields count={count} columns={columns} />
    <Buttons />
  </Panel>
);

/** Tabs over a form (the "add" / "manage" pages with two tabs). */
const tabbedForm = ({ tabs = 2, count = 5, columns = 2 } = {}) => (
  <Panel>
    <Tabs count={tabs} />
    <Fields count={count} columns={columns} />
    <Buttons />
  </Panel>
);

// ---- the pages ------------------------------------------------------------------------------------------------------

const PAGE_SKELETONS = {
  // admin
  '/admin/departments': () => (
    <Panel>
      <Toolbar fields={1} buttons={1} sx={{ mb: 3 }} />
      <CardGrid count={8} height={72} />
    </Panel>
  ),
  '/admin/lockouts': () => tabbedTable({ tabs: 2, search: false, cols: 5 }),
  '/admin/logs': () => searchTable({ fields: 3, buttons: 0, cols: 7, rows: 10 }),
  '/admin/role-permissions': () => (
    <Panel>
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Bar w={130} h={36} />
        <Bar w={130} h={36} />
      </Stack>
      <Bar sx={{ mb: 3, maxWidth: 420 }} />
      <Grid container spacing={2}>
        {Array.from({ length: 12 }, (_v, i) => (
          <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
            <Bar h={44} />
          </Grid>
        ))}
      </Grid>
      <Buttons />
    </Panel>
  ),
  '/admin/roles': () => (
    <Panel>
      <Tabs count={2} />
      <Fields count={2} columns={2} />
      <Box sx={{ my: 3 }}>
        <Fields count={6} columns={3} />
      </Box>
      <Buttons />
    </Panel>
  ),

  // billing desks
  '/billing/bills': () => finder({ heading: true }),
  '/laboratory/bills': () => finder({ heading: true }),
  '/pharmacy/bills': () => finder({ heading: true }),
  '/reception/bills': () => finder({ heading: true }),
  '/room/bills': () => finder({ heading: true }),

  // doctor
  '/doctor/appointments': () => (
    <Panel>
      <Toolbar fields={2} buttons={1} />
      <Table cols={5} rows={8} />
    </Panel>
  ),
  '/doctor/ipd': () => (
    <Box>
      <Tabs count={1} />
      <Panel maxWidth={760}>
        <Toolbar fields={0} buttons={1} sx={{ justifyContent: 'space-between' }} />
        <Bar sx={{ mb: 2 }} />
        <List rows={5} height={52} />
      </Panel>
    </Box>
  ),
  '/doctor/opd': () => (
    <Split
      left={
        <Panel>
          <Line w="50%" h={30} sx={{ mb: 1 }} />
          <List rows={4} height={48} />
        </Panel>
      }
      right={
        <Stack spacing={2}>
          <Panel>
            <Line w={140} h={28} sx={{ mb: 1 }} />
            <Bar />
          </Panel>
          <Panel>
            <Line w={140} h={28} sx={{ mb: 1 }} />
            <Bar sx={{ mb: 2 }} />
            <List rows={2} height={88} />
          </Panel>
          <Panel>
            <Bar h={96} sx={{ mb: 2 }} />
            <Bar h={48} />
          </Panel>
        </Stack>
      }
    />
  ),
  '/doctor/setup': () => (
    <Panel>
      <Fields count={8} columns={4} />
      <Box sx={{ my: 3 }}>
        <Bar h={72} />
      </Box>
      <Fields count={2} columns={2} />
      <Buttons />
    </Panel>
  ),

  // laboratory
  '/laboratory/new-test': () => (
    <Panel>
      <Line w={200} h={34} sx={{ mb: 2 }} />
      <Fields count={2} columns={2} />
      <Line w={160} h={28} sx={{ my: 2 }} />
      <Fields count={2} columns={2} />
      <Box sx={{ my: 3 }}>
        <Bar h={110} />
      </Box>
      <Fields count={3} columns={3} />
      <Buttons count={2} />
    </Panel>
  ),
  '/laboratory/patient-tests': () => finder({ tabs: 2 }),
  '/laboratory/tests': () => searchTable({ cols: 6, rows: 8 }),

  // patient
  '/patient/appointments': () => (
    <Panel maxWidth={800}>
      <Tabs count={2} full />
      <List rows={5} height={72} />
    </Panel>
  ),
  '/patient/bills': () => (
    <Panel maxWidth={900}>
      <Table cols={4} rows={5} pager={false} />
      <Stack direction="row" sx={{ justifyContent: 'flex-end', mt: 2 }}>
        <Line w={160} h={30} />
      </Stack>
      <Buttons />
    </Panel>
  ),
  '/patient/book-appointment': () => (
    <Panel maxWidth={800} sx={{ minHeight: 420 }}>
      <Fields count={2} columns={2} />
      <Box sx={{ my: 3 }}>
        <SlotGrid count={8} />
      </Box>
      <Buttons />
    </Panel>
  ),

  // pharmacy
  '/pharmacy/dispense': () => finder(),
  '/pharmacy/inventory': () => searchTable({ cols: 8, rows: 8 }),
  '/pharmacy/newmedicine': () => tabbedForm({ tabs: 2, count: 5, columns: 2 }),

  // profile
  '/profile': () => (
    <Panel>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
        <Line w={240} h={40} />
        <Bar w={110} h={28} />
      </Stack>
      <Fields count={3} columns={3} />
      <Box sx={{ my: 3 }}>
        <Fields count={5} columns={2} />
      </Box>
      <Buttons />
    </Panel>
  ),

  // reception
  '/reception/appointments': () => (
    <Panel>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
        <Line w={200} h={32} />
        <Bar w={80} h={28} />
      </Stack>
      <Table cols={5} rows={8} />
    </Panel>
  ),
  '/reception/book-appointment': () => finder(),
  '/reception/lockouts': () => (
    <Panel>
      <Toolbar fields={0} buttons={1} sx={{ justifyContent: 'flex-end' }} />
      <Table cols={4} rows={6} />
    </Panel>
  ),
  '/reception/members': () => tabbedTable({ tabs: 2, cols: 8, rows: 8 }),
  '/reception/queue': () => (
    <Box>
      <Bar h={72} sx={{ mb: 3 }} />
      <Grid container spacing={3}>
        {[0, 1, 2].map((i) => (
          <Grid key={i} size={{ xs: 12, md: 4 }}>
            <Bar h={56} sx={{ mb: 1.5 }} />
            <List rows={4} height={64} />
          </Grid>
        ))}
      </Grid>
    </Box>
  ),
  '/reception/register-employee': () => gridForm({ count: 11 }),
  '/reception/register-patient': () => gridForm({ count: 14 }),

  // rooms
  '/room/add': () => (
    <Panel>
      <Fields count={5} columns={3} />
      <Buttons />
    </Panel>
  ),
  '/room/admissions': () => tabbedTable({ tabs: 3, cols: 7, rows: 8 }),
  '/room/admit': () => finder(),
  '/room/categories': () => (
    <Panel>
      <Tabs count={2} />
      <Fields count={3} columns={3} />
      <Line w={160} h={28} sx={{ my: 2 }} />
      <Bar sx={{ maxWidth: 360 }} />
      <Buttons />
    </Panel>
  ),
  '/room/rooms': () => searchTable({ fields: 2, cols: 7, rows: 8 }),
};

const pathOf = (url) => String(url ?? '').split(/[?#]/)[0].replace(/\/+$/, '') || '/';

/** The skeleton of the page at this address, or null when there is none (the page then opens with the top bar only). */
export function getPageSkeleton(url) {
  const make = PAGE_SKELETONS[pathOf(url)];
  return make ? <Shell>{make()}</Shell> : null;
}

/** The addresses that have a skeleton (used by the check that every dashboard page has one). */
export const SKELETON_PATHS = Object.keys(PAGE_SKELETONS);
