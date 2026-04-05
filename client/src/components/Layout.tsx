import { Outlet } from 'react-router-dom';
import {
  Alert,
  AppBar,
  Box,
  Container,
  IconButton,
  Snackbar,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import StorefrontIcon from '@mui/icons-material/Storefront';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useColorMode } from '../context/ColorModeContext';
import { useNotificationStore } from '../stores/useNotificationStore';
import styles from './Layout.module.css';

export default function Layout() {
  const { mode, toggleColorMode } = useColorMode();
  const { open, message, severity, hideNotification } = useNotificationStore();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static" elevation={1} color="default">
        <Toolbar className={styles.toolbar}>
          <StorefrontIcon color="primary" />
          <Typography variant="h6" fontWeight={700} letterSpacing={-0.5} sx={{ flexGrow: 1 }}>
            Авито — Личный кабинет
          </Typography>
          <Tooltip title={mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}>
            <IconButton
              onClick={toggleColorMode}
              color="inherit"
              aria-label={mode === 'light' ? 'Включить тёмную тему' : 'Включить светлую тему'}
            >
              {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ flex: 1, bgcolor: 'background.default', py: 3 }}>
        <Container maxWidth="xl">
          <Outlet />
        </Container>
      </Box>

      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={(_, reason) => {
          if (reason === 'clickaway') return;
          hideNotification();
        }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={severity} onClose={hideNotification} variant="filled">
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
}