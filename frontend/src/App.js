import React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Paper } from '@mui/material';

function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            SQL IDE
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="xl" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', py: 2 }}>
        <Box sx={{ display: 'flex', flexGrow: 1 }}>
          <Box sx={{ width: '25%', p: 1 }}>
            <Paper sx={{ height: '100%', p: 2 }}>
              <Typography variant="h6">Connection Manager</Typography>
              {/* Connection manager content will go here */}
            </Paper>
          </Box>
          <Box sx={{ width: '75%', p: 1, display: 'flex', flexDirection: 'column' }}>
            <Paper sx={{ flex: 1, p: 2, mb: 1 }}>
              <Typography variant="h6">SQL Editor</Typography>
              {/* SQL editor content will go here */}
            </Paper>
            <Paper sx={{ flex: 1, p: 2, mt: 1 }}>
              <Typography variant="h6">Results</Typography>
              {/* Results content will go here */}
            </Paper>
          </Box>
        </Box>
      </Container>
      <Box component="footer" sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
        <Typography variant="body2" align="center">
          © 2024 SQL IDE
        </Typography>
      </Box>
    </Box>
  );
}

export default App;
