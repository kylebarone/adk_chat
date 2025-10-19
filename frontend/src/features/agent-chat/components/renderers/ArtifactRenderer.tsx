import React from 'react';
import { Box, Typography } from '@mui/material';

interface ArtifactRendererProps {
  artifact: any;
}

/**
 * ArtifactRenderer displays artifacts (e.g. images, CSVs) returned by
 * tools.  For this demo we provide a placeholder implementation.  In a
 * complete application you would fetch the artifact content from the
 * backend and render it appropriately.
 */
const ArtifactRenderer: React.FC<ArtifactRendererProps> = ({ artifact }) => {
  return (
    <Box mt={1} p={1} border={1} borderColor="grey.300" borderRadius={1}>
      <Typography variant="caption" sx={{ fontStyle: 'italic' }}>
        [Artifact received: {artifact?.filename || JSON.stringify(artifact).substring(0, 50)}...]
      </Typography>
    </Box>
  );
};

export default ArtifactRenderer;