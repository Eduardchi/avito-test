import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ textAlign: 'center', py: 10 }}>
      <Typography variant="h1" fontSize={96} fontWeight={700} color="text.disabled">
        404
      </Typography>
      <Typography variant="h5" mb={3}>
        Страница не найдена
      </Typography>
      <Button variant="contained" onClick={() => navigate('/ads')}>
        На главную
      </Button>
    </Box>
  );
}
