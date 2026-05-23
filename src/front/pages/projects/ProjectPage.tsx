import React, {useState, useEffect, useCallback} from 'react';
import {useParams} from "react-router-dom";
import axios from "axios";
import {Box, Typography} from '@mui/material';
import {iTestProject} from "../../test/pages/TestPage/TestPage";

export const ProjectPage: React.FC = () => {

    const {id} = useParams();

    const [project, setProject] = useState<iTestProject| null>(null);

    const fetchProject = useCallback(async() => {

        const {data: fetchedProject} = await axios.get(`http://127.0.0.1:3001/api/v1/projects/${id}`, {
            headers: {
                Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDdkOWVmYzlkN2Y4YjQ1YmI5ZDg1MyIsImlhdCI6MTc3NzEwMjIwNSwiZXhwIjoxNzgyMjg2MjA1fQ.EJUJEyiIPzQKcekpAHG5FsDB2DDbDj9njA1pHwgZSZY"
            }
        });
        if (!fetchedProject) throw new Error('Project not found');

        setProject(fetchedProject.data);

    }, []);

    useEffect(() => {
        fetchProject();
    }, [])

    return (
        <Box>
            {project ? <Box
                sx={{
                    padding: '2rem 8rem'
                }}
            >

                <Box>
                    <Typography variant={'h2'}><b>Project name:</b> {project.projectName}</Typography>
                </Box>
                <Box>
                    <Typography variant={'body1'}>{project.description}</Typography>
                </Box>

            </Box> : <Box>No Project Found</Box>}
        </Box>
    );
};