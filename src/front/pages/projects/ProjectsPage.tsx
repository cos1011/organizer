import React, {useState, useEffect, useCallback} from 'react';
import axios from "axios";
import {ProjectItem} from "./ProjectItem";
import {Box, Typography} from '@mui/material';
import {NavLink} from "react-router-dom";

export const ProjectsPage: React.FC = () => {

    const [projects, setProjects] = useState([]);

    const fetchProjects = useCallback(async () => {
        const req = await axios.get('http://127.0.0.1:3001/api/v1/projects', {
            headers: {
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDdkOWVmYzlkN2Y4YjQ1YmI5ZDg1MyIsImlhdCI6MTc3NzEwMjIwNSwiZXhwIjoxNzgyMjg2MjA1fQ.EJUJEyiIPzQKcekpAHG5FsDB2DDbDj9njA1pHwgZSZY'
            }
        });

        if(req.data.data) setProjects(req.data.data);
    }, []);

    useEffect(() => {

        fetchProjects();

    }, []);

    const renderedProjects = projects.map((project) => {
       return (
           <Box>
                <ProjectItem project={project}/>
           </Box>
       )
    });

    return (
        <Box>
            <Box>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        justifyContent: 'space-around',
                        backgroundColor: '#E5E4E2'
                    }}
                >{renderedProjects}</Box>
            </Box>
        </Box>
    );
};