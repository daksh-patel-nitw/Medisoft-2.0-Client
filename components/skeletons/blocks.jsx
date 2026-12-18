import { Box, Card, CardContent, Divider, Skeleton, Stack } from '@mui/material';
import Grid from '@mui/material/Grid2';

/**
 * The pieces the page skeletons (pageSkeletons.jsx) are built from. They are plain grey blocks: no labels, no text
 * boxes, no chips, nothing readable - only the SHAPE of a page (a search bar, a table, a grid of fields), so the screen
 * looks like the page that is about to open.
 */

const INPUT_HEIGHT = 40;
const BUTTON_HEIGHT = 36;
// a few different widths so a table does not look like a wall of identical bars
const CELL_WIDTHS = ['62%', '80%', '48%', '70%', '56%', '84%', '44%', '66%'];

/** A box the size of an input or a button. */
export const Bar = ({ w = '100%', h = INPUT_HEIGHT, sx }) => <Skeleton variant="rounded" width={w} height={h} sx={sx} />;

/** A line of text (a heading, a label, a value). */
export const Line = ({ w = '40%', h = 24, sx }) => <Skeleton variant="text" width={w} height={h} sx={sx} />;

/** The wrapper every page skeleton sits in: announced to screen readers as "loading". */
export const Shell = ({ children }) => (
  <Box role="status" aria-label="Loading page" aria-busy="true">
    {children}
  </Box>
);

/** A card that holds the page's content, optionally narrow and centred like the pages that are not full width. */
export const Panel = ({ children, maxWidth, sx }) => (
  <Card sx={{ width: '100%', ...(maxWidth && { maxWidth, mx: 'auto' }), boxShadow: 3, ...sx }}>
    <CardContent>{children}</CardContent>
  </Card>
);

/** A row of tab headers. `full` stretches them across the card (the patient pages). */
export const Tabs = ({ count = 2, full = false }) => (
  <Stack direction="row" spacing={full ? 0 : 1} sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
    {Array.from({ length: count }, (_v, i) => (
      <Box key={i} sx={{ ...(full ? { flex: 1 } : { width: 140 }), p: 1.25 }}>
        <Line w={full ? '45%' : '80%'} h={24} sx={{ mx: full ? 'auto' : 0 }} />
      </Box>
    ))}
  </Stack>
);

/** The bar above a table or list: `fields` search/filter boxes and `buttons` buttons. */
export const Toolbar = ({ fields = 1, buttons = 0, sx }) => (
  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 2, alignItems: { sm: 'center' }, ...sx }}>
    {Array.from({ length: fields }, (_v, i) => (
      <Bar key={`f${i}`} w="100%" sx={{ flex: 1, maxWidth: { sm: i === 0 && fields === 1 ? 360 : 'none' } }} />
    ))}
    {Array.from({ length: buttons }, (_v, i) => (
      <Bar key={`b${i}`} w={110} h={BUTTON_HEIGHT} sx={{ flexShrink: 0 }} />
    ))}
  </Stack>
);

/** A table: a header row, `rows` body rows of `cols` cells, and (by default) the page-size bar underneath. */
export const Table = ({ cols = 6, rows = 8, pager = true }) => (
  <Box sx={{ overflowX: 'hidden' }}>
    <Stack direction="row" spacing={2} sx={{ py: 1.5, px: 1 }}>
      {Array.from({ length: cols }, (_v, c) => (
        <Box key={c} sx={{ flex: 1 }}>
          <Line w="55%" h={22} />
        </Box>
      ))}
    </Stack>
    <Divider />
    {Array.from({ length: rows }, (_v, r) => (
      <Box key={r}>
        <Stack direction="row" spacing={2} sx={{ py: 1.75, px: 1 }}>
          {Array.from({ length: cols }, (_c, c) => (
            <Box key={c} sx={{ flex: 1 }}>
              <Line w={CELL_WIDTHS[(r + c) % CELL_WIDTHS.length]} h={20} />
            </Box>
          ))}
        </Stack>
        <Divider />
      </Box>
    ))}
    {pager && (
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end', alignItems: 'center', pt: 2 }}>
        <Line w={90} h={22} />
        <Line w={70} h={22} />
        <Bar w={32} h={32} />
        <Bar w={32} h={32} />
      </Stack>
    )}
  </Box>
);

/** A grid of input boxes, `columns` to a row on a wide screen. */
export const Fields = ({ count = 6, columns = 3, rowGap = 2 }) => (
  <Grid container spacing={rowGap}>
    {Array.from({ length: count }, (_v, i) => (
      <Grid key={i} size={{ xs: 12, sm: 6, md: 12 / columns }}>
        <Bar />
      </Grid>
    ))}
  </Grid>
);

/** One or more buttons, to the right (or `flex-start`). */
export const Buttons = ({ count = 1, align = 'flex-end', sx }) => (
  <Stack direction="row" spacing={1.5} sx={{ justifyContent: align, mt: 2, ...sx }}>
    {Array.from({ length: count }, (_v, i) => (
      <Bar key={i} w={120} h={BUTTON_HEIGHT} />
    ))}
  </Stack>
);

/** A list of rows (a column of cards, a short result list). */
export const List = ({ rows = 5, height = 56 }) => (
  <Stack spacing={1.5}>
    {Array.from({ length: rows }, (_v, i) => (
      <Bar key={i} h={height} />
    ))}
  </Stack>
);

/** A grid of small cards (the department cards, the room-category cards). */
export const CardGrid = ({ count = 8, height = 96 }) => (
  <Grid container spacing={2}>
    {Array.from({ length: count }, (_v, i) => (
      <Grid key={i} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
        <Bar h={height} />
      </Grid>
    ))}
  </Grid>
);

/** Two columns side by side on a wide screen (the doctor's patient history next to the prescription). */
export const Split = ({ left, right, leftSize = 4 }) => (
  <Grid container spacing={2} sx={{ alignItems: 'flex-start' }}>
    <Grid size={{ xs: 12, md: leftSize }}>{left}</Grid>
    <Grid size={{ xs: 12, md: 12 - leftSize }}>{right}</Grid>
  </Grid>
);

/** A row of time-slot boxes (the appointment booking screens). */
export const SlotGrid = ({ count = 8 }) => (
  <Grid container spacing={1.5}>
    {Array.from({ length: count }, (_v, i) => (
      <Grid key={i} size={{ xs: 6, sm: 3 }}>
        <Bar h={44} />
      </Grid>
    ))}
  </Grid>
);
