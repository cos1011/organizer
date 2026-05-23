import React, {useCallback, useState, useEffect} from "react";
import {NavLink} from "react-router-dom";
import axios from "axios";
import {Box, Typography, Grid, Button} from '@mui/material';
import {iTestProject} from "../../test/pages/TestPage/TestPage";


export const MainPageHeader: React.FC = () => {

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
    }, [])

    const renderedProjects = projects ? projects.map((project: iTestProject) => {
        return (
            <Grid
                size={3}
                sx={{
                    border: "0.2rem",
                    borderRadius: '2rem'
                }}
            >
                <Box>
                    <Typography variant={'h5'}>{project.projectName}</Typography>
                </Box>
                <Box
                    sx={{
                        'marginTop': '0.1rem'
                    }}
                >
                    <Typography
                        variant={'body1'}
                    >
                        {project.description}
                    </Typography>
                </Box>
                <Box
                    sx={{marginTop:'0.5rem'}}
                >
                    <Box>
                        <Typography variant="body2"><strong>Country:</strong> {project.location.country}</Typography>
                    </Box>
                    <Box>
                        <Typography variant="body2"><strong>City:</strong> {project.location.city}</Typography>
                    </Box>
                </Box>
                <Box sx={{marginTop: '0.5rem'}}>
                    <Button variant={'contained'}><NavLink style={{textDecoration: 'none'}} to={`/projects/${String(project.id)}`}>Learn more</NavLink></Button>
                </Box>
            </Grid>
        );
    }) : null;

    return (
        <Box>
            <Box>
                <Box
                    sx={{
                        marginBottom: '1rem'
                    }}
                >
                    <Typography
                        variant={'h3'}
                    >
                        All Projects
                    </Typography>
                </Box>
                <Grid
                    container
                    spacing={2}
                    sx={{marginTop: '2rem'}}
                >
                    {renderedProjects}
                </Grid>
            </Box>
            <Box
                sx={{
                    marginTop: '5rem'
                }}
            >
                <Box>
                    <Typography variant="h3">Completed projects</Typography>
                </Box>
                <Box
                    sx={{marginTop: '2rem'}}
                >
                    
                </Box>
            </Box>
        </Box>
    );
};