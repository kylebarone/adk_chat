import React from 'react';
import { Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { ExpandMore as ExpandMoreIcon, CheckCircle as CheckIcon } from '@mui/icons-material';
import type { FunctionResponse } from '../../types';

interface FunctionResponseRendererProps {
  response: FunctionResponse;
}

/**
 * FunctionResponseRenderer displays the result of a tool invocation.  It
 * prints the tool name and the returned content.  Complex objects are
 * rendered as formatted JSON.  You may customize this to render tables,
 * images or other UI depending on the tool. */
const FunctionResponseRenderer: React.FC<FunctionResponseRendererProps> = ({ response }) => {
  return (
    <Box sx={{ mt: 1 }}>
      <Accordion elevation={0} sx={{ bgcolor: 'success.lighter' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CheckIcon fontSize="small" color="success" />
            <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
              Tool Response: {response.name}
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Box
            component="pre"
            sx={{
              m: 0,
              p: 1,
              fontSize: '0.75rem',
              overflowX: 'auto',
              bgcolor: 'background.paper',
              borderRadius: 1,
              border: 1,
              borderColor: 'divider',
            }}
          >
            {JSON.stringify(response.content, null, 2)}
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default FunctionResponseRenderer;