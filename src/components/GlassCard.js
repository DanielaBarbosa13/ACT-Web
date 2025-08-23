import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';

const GlassCard = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  backdropFilter: 'blur(10px)', 
  border: `1px solid ${theme.palette.primary.main}33`, 
  borderRadius: 12,
  padding: theme.spacing(3), 
}));

export default GlassCard;