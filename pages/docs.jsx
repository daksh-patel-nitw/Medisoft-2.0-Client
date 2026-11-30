import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  AppBar, Toolbar, Typography, Button, Box, Container, Card, CardContent, Chip, Divider, Dialog,
  IconButton, InputAdornment, List, ListItemButton, ListItemText, Stack, TextField, Table, TableBody,
  TableCell, TableHead, TableRow, Paper, Alert,
} from '@mui/material';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';
import { DOC_INTRO, DOC_SECTIONS } from '../utils/docsContent';

// Public user guide (no login needed): every screen of MediSoft with a screenshot whose buttons, dropdowns and
// text boxes carry red numbers 1, 2, 3 ... and a table below it saying what each number does.
// The text lives in utils/docsContent.js; the pictures in public/docs/img/ (made by scripts/docs-screenshots).

const KIND_LABEL = {
  button: 'Button', textbox: 'Text box', dropdown: 'Dropdown', checkbox: 'Checkbox', radio: 'Option',
  switch: 'Switch', tab: 'Tab', link: 'Link', date: 'Date box', table: 'Table', area: 'Area',
};

const NumberBadge = ({ n }) => (
  <Box
    component="span"
    sx={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 26, px: 0.75,
      borderRadius: '13px', bgcolor: '#e11d48', color: '#fff', fontWeight: 700, fontSize: 13, boxShadow: 1,
    }}
  >
    {n}
  </Box>
);

function ScreenCard({ screen, onZoom }) {
  return (
    <Card id={screen.id} variant="outlined" sx={{ mb: 4, scrollMarginTop: 16 }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold" gutterBottom>{screen.title}</Typography>
        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mb: 2 }}>
          {screen.menu && <Chip size="small" color="primary" variant="outlined" label={`Menu: ${screen.menu}`} />}
          {screen.who && <Chip size="small" variant="outlined" label={`Who: ${screen.who}`} />}
        </Stack>
        <Typography paragraph>{screen.purpose}</Typography>

        {screen.image && (
          <Box sx={{ position: 'relative', mb: 3 }}>
            <Box
              component="img"
              src={`/docs/img/${screen.image}.png`}
              alt={`${screen.title} screen with numbered controls`}
              loading="lazy"
              onClick={() => onZoom(screen)}
              sx={{ width: '100%', display: 'block', border: 1, borderColor: 'divider', borderRadius: 1, cursor: 'zoom-in' }}
            />
            <IconButton
              size="small" aria-label="Enlarge screenshot" onClick={() => onZoom(screen)}
              sx={{ position: 'absolute', right: 8, top: 8, bgcolor: 'background.paper', boxShadow: 1, '&:hover': { bgcolor: 'grey.200' } }}
            >
              <ZoomInIcon fontSize="small" />
            </IconButton>
          </Box>
        )}

        {screen.items?.length > 0 && (
          <Paper variant="outlined" sx={{ mb: 3, overflowX: 'auto' }}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: 'grey.100' }}>
                  <TableCell width={56}>No.</TableCell>
                  <TableCell width={170}>Control</TableCell>
                  <TableCell>What it does</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {screen.items.map((item) => (
                  <TableRow key={item.n} hover>
                    <TableCell><NumberBadge n={item.n} /></TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">{item.label}</Typography>
                      <Typography variant="caption" color="text.secondary">{KIND_LABEL[item.kind] || item.kind}</Typography>
                    </TableCell>
                    <TableCell>{item.text}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        )}

        {screen.steps?.length > 0 && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>How to use it</Typography>
            <Box component="ol" sx={{ m: 0, pl: 3 }}>
              {screen.steps.map((step, i) => (
                <Typography component="li" key={i} sx={{ mb: 0.5 }}>{step}</Typography>
              ))}
            </Box>
          </Box>
        )}

        {screen.tips?.length > 0 && (
          <Alert icon={<LightbulbOutlinedIcon />} severity="info" sx={{ mt: 1 }}>
            {screen.tips.map((tip, i) => <div key={i}>{tip}</div>)}
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

export default function DocsPage() {
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(null);

  const q = query.trim().toLowerCase();
  const sections = useMemo(() => {
    if (!q) return DOC_SECTIONS;
    const hit = (screen) =>
      [screen.title, screen.menu, screen.purpose, ...(screen.steps || []), ...(screen.tips || []),
        ...(screen.items || []).flatMap((i) => [i.label, i.text])].join(' ').toLowerCase().includes(q);
    return DOC_SECTIONS
      .map((section) => ({ ...section, screens: section.screens.filter(hit) }))
      .filter((section) => section.screens.length > 0);
  }, [q]);

  return (
    <Box sx={{ bgcolor: '#f4f6f8', minHeight: '100%' }}>
      <Head>
        <title>MediSoft User Guide</title>
        <meta name="description" content="Screen-by-screen guide to using MediSoft, with numbered screenshots." />
      </Head>

      <AppBar position="sticky" sx={{ bgcolor: 'white', color: 'primary.main' }} elevation={1}>
        <Toolbar>
          <MenuBookIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            MediSoft User Guide
          </Typography>
          <Stack direction="row" spacing={1}>
            <Link href="/" passHref><Button color="primary">Home</Button></Link>
            <Link href="/home" passHref><Button color="primary">Open the app</Button></Link>
            <Link href="/auth/login" passHref><Button variant="contained" disableElevation>Login</Button></Link>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ py: 3 }}>
        <Box sx={{ display: 'flex', gap: 3, alignItems: 'flex-start' }}>
          {/* Contents: stays in view while the guide scrolls (wide screens only) */}
          <Box
            component="nav"
            aria-label="Guide contents"
            sx={{
              display: { xs: 'none', md: 'block' }, width: 280, flexShrink: 0, position: 'sticky', top: 80,
              maxHeight: 'calc(100dvh - 140px)', overflowY: 'auto', bgcolor: 'background.paper', border: 1,
              borderColor: 'divider', borderRadius: 1, p: 1,
            }}
          >
            <List dense disablePadding>
              {sections.map((section) => (
                <React.Fragment key={section.id}>
                  <ListItemButton component="a" href={`#${section.id}`} sx={{ fontWeight: 'bold' }}>
                    <ListItemText primary={section.title} primaryTypographyProps={{ fontWeight: 'bold', color: 'primary' }} />
                  </ListItemButton>
                  {section.screens.map((screen) => (
                    <ListItemButton key={screen.id} component="a" href={`#${screen.id}`} sx={{ pl: 4 }}>
                      <ListItemText primary={screen.title} primaryTypographyProps={{ variant: 'body2' }} />
                    </ListItemButton>
                  ))}
                </React.Fragment>
              ))}
            </List>
          </Box>

          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <TextField
              fullWidth size="small" placeholder="Search the guide (e.g. appointment, bill, medicine) ..."
              value={query} onChange={(e) => setQuery(e.target.value)} sx={{ mb: 3, bgcolor: 'background.paper' }}
              slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> } }}
            />

            {!q && (
              <Card variant="outlined" sx={{ mb: 4 }}>
                <CardContent>
                  <Typography variant="h4" fontWeight="bold" gutterBottom>{DOC_INTRO.title}</Typography>
                  {DOC_INTRO.paragraphs.map((p, i) => <Typography paragraph key={i}>{p}</Typography>)}
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>How the numbers work</Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                    <NumberBadge n={1} /><NumberBadge n={2} /><NumberBadge n={3} />
                    <Typography>
                      Every screenshot has red boxes with a number. Find the same number in the table under the picture to see what that control does.
                    </Typography>
                  </Stack>
                  <Divider sx={{ my: 2 }} />
                  <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Who sees what</Typography>
                  <Typography>{DOC_INTRO.access}</Typography>
                </CardContent>
              </Card>
            )}

            {sections.length === 0 && <Typography color="text.secondary">Nothing in the guide matches “{query}”.</Typography>}

            {sections.map((section) => (
              <Box key={section.id} id={section.id} sx={{ scrollMarginTop: 16 }}>
                <Typography variant="h4" fontWeight="bold" color="primary" sx={{ mt: 2, mb: 1 }}>{section.title}</Typography>
                {section.intro && <Typography color="text.secondary" paragraph>{section.intro}</Typography>}
                {section.screens.map((screen) => <ScreenCard key={screen.id} screen={screen} onZoom={setZoom} />)}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>

      <Dialog open={Boolean(zoom)} onClose={() => setZoom(null)} maxWidth={false} PaperProps={{ sx: { maxWidth: '96vw' } }}>
        {zoom && (
          <Box sx={{ position: 'relative' }}>
            <IconButton aria-label="Close" onClick={() => setZoom(null)} sx={{ position: 'absolute', right: 8, top: 8, bgcolor: 'background.paper' }}>
              <CloseIcon />
            </IconButton>
            <Box component="img" src={`/docs/img/${zoom.image}.png`} alt={zoom.title} sx={{ display: 'block', maxWidth: '96vw', maxHeight: '92vh' }} />
          </Box>
        )}
      </Dialog>
    </Box>
  );
}
