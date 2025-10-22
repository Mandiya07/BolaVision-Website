import React from 'react';
import { OfficialBolaVisionLogo } from './OfficialBolaVisionLogo';

// This component is an alias for OfficialBolaVisionLogo to ensure consistency.
export const BolaVisionLogo: React.FC<React.HTMLAttributes<HTMLSpanElement>> = (props) => (
  <OfficialBolaVisionLogo {...props} />
);
