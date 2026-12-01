import { Box, Card, CardContent, Skeleton, Stack } from '@mui/material';

/**
 * Stand-in for the page content while the next page is being opened (the sign-in check runs first). The menu and top
 * bar around it stay in place, so the screen never goes blank. Generic on purpose: a title, a few cards and a table.
 */
export default function PageSkeleton() {
  return (
    <Box role="status" aria-label="Loading page" aria-busy="true">
      <Skeleton variant="text" width={220} height={44} sx={{ mb: 2 }} />
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} variant="rounded" height={88} sx={{ flex: 1 }} />
        ))}
      </Stack>
      <Card>
        <CardContent>
          <Skeleton variant="text" width="30%" height={32} sx={{ mb: 1 }} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} variant="text" height={36} />
          ))}
        </CardContent>
      </Card>
    </Box>
  );
}
