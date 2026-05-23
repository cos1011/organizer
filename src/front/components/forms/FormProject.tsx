import React, { useState, useEffect, useCallback } from 'react';
import axios from "axios";
import {Grid, Box, TextField, InputLabel, FormControl, Select, MenuItem} from '@mui/material';

export const FormProject = () => {

    interface iManager {
        fName: string;
        lName: string;
        role: string;
    }

    const [projectName, setProjectName] = useState('');
    const [projectDescription, setProjectDescription] = useState('');
    const [projectManagers, setProjectManagers] = useState([]);

    const fetchManagers = useCallback(async () => {
        const {data: users} =  await axios.get('http://127.0.0.1:3001/api/v1/users',
            {
                headers: {
                    Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5YjZhNjE3ZTM2MWUzZGMyMWRkMGYwNiIsImlhdCI6MTc3NDY0NTQxNSwiZXhwIjoxNzc5ODI5NDE1fQ.x65NBDaw-ocAsop4XcoTODDbJ9yWjB7tf25Tj3a9yeY'
                }
            });

        setProjectManagers(users.data.filter((user:iManager) => user.role ==='manager'));

    }, []);

    useEffect(() => {
        fetchManagers();
    }, [])

    console.log(projectManagers);

    const renderedManagers = projectManagers ? projectManagers.map(({fName, lName}: iManager, index) => {
        return <MenuItem value={index+1}>{fName} {lName}</MenuItem>
    }) : null;

    return (
        <Box
            sx={{
                padding: '2rem 30rem'
            }}
        >
            <Grid
                container
                spacing={2}
                sx={{
                    justifyContent: 'center'
                }}
            >
                <Grid
                    size={12}
                >
                    <Box>
                        <FormControl fullWidth>
                            <InputLabel htmlFor={'project-name'}>Project name</InputLabel>
                            <TextField id={'project-name'} variant={'outlined'} />
                        </FormControl>
                    </Box>
                </Grid>
                <Grid
                    size={12}
                >
                    <Box>
                        <FormControl fullWidth>
                            <InputLabel htmlFor={'project-description'}>Project description</InputLabel>
                            <TextField id={'project-description'} variant={'outlined'} multiline minRows={8}/>
                        </FormControl>
                    </Box>
                </Grid>
                <Grid size={12}>
                    <Box>
                        <FormControl fullWidth>
                            <InputLabel htmlFor={'project-manager'}>Project manager</InputLabel>
                            <Select>
                                {renderedManagers}
                            </Select>
                        </FormControl>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};