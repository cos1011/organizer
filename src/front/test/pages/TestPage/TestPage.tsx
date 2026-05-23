import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Box, Typography, styled } from "@mui/material";

export interface iTestProject {
    id: string;
    projectName: string;
    description: string;
    personnel: {
        manager: {
            name: string
        },
        team: []
    };
    location: {
        country?: string;
        city?: string;
    }
}

export const TestPage: React.FC = () => {

    const [ projects, setProjects ] = useState([]);

    const fetchProjects = useCallback(async () => {

        const {data:items} = await axios.get('http://127.0.0.1:3001/api/v1/projects',
            {
                headers: {
                    Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5YjZhNjE3ZTM2MWUzZGMyMWRkMGYwNiIsImlhdCI6MTc3NDY0NTQxNSwiZXhwIjoxNzc5ODI5NDE1fQ.x65NBDaw-ocAsop4XcoTODDbJ9yWjB7tf25Tj3a9yeY'
                }
            }
        );

        setProjects(items.data);

    }, []);

    useEffect(() => {
        fetchProjects();
    }, []);

    const StyledProjectCard = styled(Box)(({theme}) => ({
        margin: '2rem 1.2rem',
        padding: '3rem 5rem',
        backgroundColor: '#A9A9A9',
        borderRadius: theme.shape.borderRadius
    }));

    const renderedProjects = projects ? projects.map((project:iTestProject) => {

        return (
            <StyledProjectCard>
                <Box>
                    <Box><Typography variant="h3">{project.projectName}</Typography></Box>
                    <Box><Typography variant="body2">{project.description}</Typography></Box>
                </Box>
                <Box>
                    <Box>
                        
                    </Box>
                    <Box>
                        
                    </Box>
                </Box>
            </StyledProjectCard>
        );
    }) : null;

    return (
        <Box>
            <Box>
                <Box>
                    <Box>
                        <Box>
                            <Typography variant="h1">Testing Page</Typography>
                        </Box>
                    <Box>
                    </Box>
                    </Box>
                    
                    <Box
                        sx={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-around'
                        }}
                    >
                        {renderedProjects}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};