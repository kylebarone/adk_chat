import React from 'react';
import { Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { ExpandMore as ExpandMoreIcon, Build as BuildIcon } from '@mui/icons-material';
import type { FunctionCall } from '../../types';

interface FunctionCallRendererProps {
  call: FunctionCall;
}

/**
 * FunctionCallRenderer displays a function/tool invocation emitted by the
 * agent.  It prints the function name and its JSON arguments for the user
 * to see what tool is being called.
 */
const FunctionCallRenderer: React.FC<FunctionCallRendererProps> = ({ call }) => {
  return (
    <Box sx={{ mt: 1 }}>
      <Accordion elevation={0} sx={{ bgcolor: 'action.hover' }}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <BuildIcon fontSize="small" color="action" />
            <Typography variant="caption" sx={{ fontWeight: 'bold' }}>
              Tool: {call.name}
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
            {JSON.stringify(call.arguments, null, 2)}
          </Box>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};

export default FunctionCallRenderer;