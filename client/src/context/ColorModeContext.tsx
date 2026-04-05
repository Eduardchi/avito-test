import { useMemo } from 'react';
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import { useColorModeStore } from '../stores/useColorModeStore';

// Хук для удобного доступа к теме из любого компонента
export function useColorMode() {
  return useColorModeStore();
}

export function ColorModeProvider({ children }: { children: React.ReactNode }) {
  const { mode } = useColorModeStore();

  const theme = useMemo(
    () =>
      createTheme({
        palette: { mode },
      }),
    [mode],
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}