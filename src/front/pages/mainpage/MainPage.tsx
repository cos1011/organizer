import React from "react";
import {Box, Typography, Grid} from '@mui/material';
import {Navbar} from "../../components/Navbar";
import {MainPageHeader} from "./MainPageHeader";

export const MainPage: React.FC = () => {
    return (
        <Box>
            <Box>
                <Navbar />
            </Box>
            <Box
                sx={{
                    padding: '2rem 5rem'
                }}
            >
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(8, 1fr)'
                    }}
                >
                    <Box>
                        
                    </Box>
                    <Box
                        sx={{
                            gridColumn: '1 / span 4'
                        }}
                    >
                        <Box>
                            <Typography variant="h1"><strong>Workspace</strong></Typography>
                        </Box>
                        <Box
                            sx={{
                                marginTop: '2rem'
                            }}
                        >
                            <Typography variant="body1">Set up workflow to meet requirements</Typography>
                        </Box>
                    </Box>
                    <Box
                        sx={{
                            gridColumn: '5 / span 4',
                            position: 'relative'
                        }}
                    >
                            <img 
                                style={{width: '100%', borderRadius: '1.5rem'}} 
                                src={'/images/workspace.webp'} alt="workspace" 
                            />
                    </Box>
                </Box>
                <Box sx={{marginTop: '3rem'}}>
                    <MainPageHeader />
                </Box>
            </Box>
        </Box>
    );
};