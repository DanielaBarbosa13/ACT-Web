import React, { useState, useEffect, useCallback } from 'react';
import { getPredictedPrices } from '../mockApi';
import { toast } from 'react-toastify';

// MUI Imports
import {
    Box, Typography, Button, Grid, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, IconButton, Popover, TextField, Select, MenuItem, FormControl,
    List, ListItem, ListItemText
} from '@mui/material';
import AddAlertIcon from '@mui/icons-material/AddAlert';
import BarChartIcon from '@mui/icons-material/BarChart';
import DeleteIcon from '@mui/icons-material/Delete';

// Custom Component Imports
import GlassCard from './GlassCard';
import FinancialReport from './FinancialReport';

const ClientPortfolio = ({ client }) => {
    const [predictions, setPredictions] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showReport, setShowReport] = useState(false);
    const [alerts, setAlerts] = useState([]);
    const [alertInputs, setAlertInputs] = useState({});
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedAsset, setSelectedAsset] = useState(null);

    const fetchInitialData = useCallback(async () => {
        setLoading(true);
        setShowReport(false);
        const data = await getPredictedPrices(client.id);
        setPredictions(data);
        setLoading(false);
    }, [client.id]);

    useEffect(() => {
        fetchInitialData();
    }, [fetchInitialData]);
    
    useEffect(() => {
        const checkPrices = async () => {
            if (alerts.length === 0) return;
            const newPredictions = await getPredictedPrices(client.id);
            const allNewAssets = [...newPredictions.stocks, ...newPredictions.crypto];
            let triggeredAlerts = [];
            alerts.forEach(alert => {
                const asset = allNewAssets.find(a => a.ticker === alert.ticker);
                if (!asset) return;
                const currentPrice = parseFloat(asset.currentPrice);
                let conditionMet = false;
                if (alert.condition === 'above' && currentPrice > alert.price) conditionMet = true;
                else if (alert.condition === 'below' && currentPrice < alert.price) conditionMet = true;
                if (conditionMet) {
                    toast.success(`📈 PRICE ALERT: ${alert.ticker} is now ${alert.condition} $${alert.price} (Current: $${currentPrice})`);
                    triggeredAlerts.push(alert);
                }
            });
            if (triggeredAlerts.length > 0) {
                setAlerts(prevAlerts => prevAlerts.filter(a => !triggeredAlerts.includes(a)));
            }
        };
        const intervalId = setInterval(checkPrices, 15000);
        return () => clearInterval(intervalId);
    }, [alerts, client.id]);

    const handleAlertInputChange = (ticker, field, value) => {
        setAlertInputs(prev => ({ ...prev, [ticker]: { ...prev[ticker], [field]: value } }));
    };

    const handleSetAlert = (ticker) => {
        const input = alertInputs[ticker];
        if (!input || !input.price || !input.condition) {
            toast.error("Please select a condition and enter a price for the alert.");
            return;
        }
        const newAlert = { ticker, condition: input.condition, price: parseFloat(input.price) };
        setAlerts(prev => [...prev, newAlert]);
        toast.info(`Alert set for ${ticker} ${input.condition === 'above' ? '>' : '<'} $${input.price}`);
    };
    
    const removeAlert = (alertToRemove) => {
        setAlerts(prev => prev.filter(a => a !== alertToRemove));
    };

    const handlePopoverOpen = (event, asset) => { setAnchorEl(event.currentTarget); setSelectedAsset(asset); };
    const handlePopoverClose = () => { setAnchorEl(null); setSelectedAsset(null); };

    const AssetTable = ({ title, assets }) => (
        <TableContainer>
            <Typography variant="h6" sx={{ p: 2 }}>{title}</Typography>
            <Table size="small">
                <TableHead>
                    <TableRow>
                        <TableCell>Ticker</TableCell>
                        <TableCell align="right">Current Price</TableCell>
                        <TableCell align="right">Predicted Price</TableCell>
                        <TableCell align="center">Signal</TableCell>
                        <TableCell align="center">Alert</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {assets.map((asset) => (
                        <TableRow key={asset.ticker}>
                            <TableCell component="th" scope="row">{asset.ticker}</TableCell>
                            <TableCell align="right">${asset.currentPrice}</TableCell>
                            <TableCell align="right">${asset.predictedPrice}</TableCell>
                            <TableCell align="center">
                                <Typography sx={{ color: asset.signal === 'BUY' ? 'success.main' : asset.signal === 'SELL' ? 'error.main' : 'text.secondary', fontWeight: 'bold' }}>
                                    {asset.signal}
                                </Typography>
                            </TableCell>
                            <TableCell align="center">
                                <IconButton size="small" onClick={(e) => handlePopoverOpen(e, asset)}>
                                    <AddAlertIcon color="primary" />
                                </IconButton>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );

    if (loading) return <Typography>Loading AI Predictions for {client.name}...</Typography>;

    return (
        <Box>
            <Typography variant="h4" gutterBottom>Portfolio for {client.name}</Typography>
            <Grid container spacing={4}>
                <Grid item xs={12}>
                    <GlassCard sx={{ p: 0 }}>
                        <AssetTable title="Technology Stocks" assets={predictions.stocks} />
                        <Box sx={{ my: 2 }} />
                        <AssetTable title="Crypto Assets" assets={predictions.crypto} />
                    </GlassCard>
                </Grid>

                {/* --- THIS IS THE NEW SECTION TO DISPLAY ACTIVE ALERTS --- */}
                {alerts.length > 0 && (
                    <Grid item xs={12} md={6}>
                        <GlassCard>
                            <Typography variant="h6" gutterBottom>Active Alerts</Typography>
                            <List dense>
                                {alerts.map((alert, index) => (
                                    <ListItem
                                        key={index}
                                        secondaryAction={
                                            <IconButton edge="end" aria-label="delete" onClick={() => removeAlert(alert)}>
                                                <DeleteIcon />
                                            </IconButton>
                                        }
                                    >
                                        <ListItemText
                                            primary={`${alert.ticker} | Notify when price is ${alert.condition} $${alert.price}`}
                                        />
                                    </ListItem>
                                ))}
                            </List>
                        </GlassCard>
                    </Grid>
                )}

                <Grid item xs={12}>
                     <Button variant="contained" startIcon={<BarChartIcon />} onClick={() => setShowReport(!showReport)}>
                        {showReport ? 'Hide Financial Report' : 'Show Financial Report'}
                    </Button>
                    {showReport && <FinancialReport predictions={predictions} />}
                </Grid>
            </Grid>
            <Popover
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                onClose={handlePopoverClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 2, width: 250 }}>
                    <Typography>Set alert for <strong>{selectedAsset?.ticker}</strong></Typography>
                    <FormControl fullWidth>
                        <Select onChange={(e) => handleAlertInputChange(selectedAsset.ticker, 'condition', e.target.value)} defaultValue="" displayEmpty>
                            <MenuItem value="" disabled>Condition...</MenuItem>
                            <MenuItem value="above">Above</MenuItem>
                            <MenuItem value="below">Below</MenuItem>
                        </Select>
                    </FormControl>
                    <TextField type="number" placeholder="Target Price" onChange={(e) => handleAlertInputChange(selectedAsset.ticker, 'price', e.target.value)} />
                    <Button variant="contained" onClick={() => { handleSetAlert(selectedAsset.ticker); handlePopoverClose(); }}>Set Alert</Button>
                </Box>
            </Popover>
        </Box>
    );
};

export default ClientPortfolio;