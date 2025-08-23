import React, { useState, useEffect, useCallback } from 'react';
import { db } from '../firebase';
import { collection, addDoc, query, where, getDocs, doc, deleteDoc } from "firebase/firestore";

// MUI Imports
import {
    Typography,
    TextField,
    Button,
    Grid,
    CardContent,
    CardActions,
    Container,
    IconButton
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';

// Custom Component Imports
import GlassCard from './GlassCard'; // We now import our reusable GlassCard
import ClientPortfolio from './ClientPortfolio';

const Dashboard = ({ user }) => {
    const [clientName, setClientName] = useState('');
    const [clientContact, setClientContact] = useState('');
    const [clients, setClients] = useState([]);
    const [selectedClient, setSelectedClient] = useState(null);

    const fetchClients = useCallback(async () => {
        if (user) {
            const q = query(collection(db, "clients"), where("fundManagerId", "==", user.uid));
            const querySnapshot = await getDocs(q);
            const clientsList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setClients(clientsList);
        }
    }, [user]);

    useEffect(() => {
        fetchClients();
    }, [fetchClients]);

    const handleAddClient = async (e) => {
        e.preventDefault();
        await addDoc(collection(db, "clients"), { name: clientName, contact: clientContact, fundManagerId: user.uid });
        setClientName('');
        setClientContact('');
        fetchClients();
    };

    const handleDeleteClient = async (clientId) => {
        if (selectedClient && selectedClient.id === clientId) {
            setSelectedClient(null);
        }
        await deleteDoc(doc(db, "clients", clientId));
        fetchClients();
    };
    
    if (selectedClient) {
        return (
            <Container>
                <Button onClick={() => setSelectedClient(null)} sx={{ mb: 2 }}>
                    &larr; Back to Dashboard
                </Button>
                {/* We'll refactor ClientPortfolio next to match the new style */}
                <ClientPortfolio client={selectedClient} />
            </Container>
        );
    }

    return (
        <Container maxWidth="lg">
            <Grid container spacing={4}>
                {/* Add Client Form in a GlassCard */}
                <Grid item xs={12} md={4}>
                    <GlassCard component="form" onSubmit={handleAddClient}>
                        <Typography variant="h6" gutterBottom>Add New Client</Typography>
                        <TextField label="Client Company Name" value={clientName} onChange={(e) => setClientName(e.target.value)} fullWidth required margin="normal" />
                        <TextField label="Client Contact Email" type="email" value={clientContact} onChange={(e) => setClientContact(e.target.value)} fullWidth required margin="normal" />
                        <Button type="submit" variant="contained" startIcon={<AddIcon />} sx={{ mt: 2 }}>Add Client</Button>
                    </GlassCard>
                </Grid>

                {/* Clients List */}
                <Grid item xs={12} md={8}>
                    <Typography variant="h5" gutterBottom>Your Clients ({clients.length})</Typography>
                    <Grid container spacing={3}>
                        {clients.map(client => (
                            <Grid item key={client.id} xs={12} sm={6}>
                                <GlassCard>
                                    <CardContent>
                                        <Typography variant="h5" component="div">{client.name}</Typography>
                                        <Typography color="text.secondary">{client.contact}</Typography>
                                    </CardContent>
                                    <CardActions>
                                        <Button size="small" variant="outlined" color="primary" startIcon={<VisibilityIcon />} onClick={() => setSelectedClient(client)}>
                                            View Portfolio
                                        </Button>
                                        <IconButton size="small" onClick={() => handleDeleteClient(client.id)} sx={{ ml: 'auto' }}>
                                            <DeleteIcon color="error" />
                                        </IconButton>
                                    </CardActions>
                                </GlassCard>
                            </Grid>
                        ))}
                    </Grid>
                </Grid>
            </Grid>
        </Container>
    );
};

export default Dashboard;