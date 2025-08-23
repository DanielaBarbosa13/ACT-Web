import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';

const GlassCard = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper, // This is our semi-transparent color
  backdropFilter: 'blur(10px)', // The frosted glass effect
  border: `1px solid ${theme.palette.primary.main}33`, // Subtle border with accent color
  borderRadius: 12,
  padding: theme.spacing(3), // Add some default padding
}));

export default GlassCard;