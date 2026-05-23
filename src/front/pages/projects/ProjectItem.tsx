import React from 'react';
import {Box, Typography, Button} from '@mui/material';
import { NavLink } from "react-router-dom";


export type TProject = {
    project: {
        _id: string;
        projectName: string;
        personnel: {
            manager: {
                name: string;
            },
            team: {
                name: string;
                role: string;
            }
        },
        active: boolean;
        description: string;
    }
}

export const ProjectItem: React.FC<TProject> = ({project}) => {

    return (
        project.active ? <Box>
            <Box>
                <Box>
                    <Typography variant={'h3'}>{project.projectName}</Typography>
                    <Box>
                        <Typography variant={'body2'}>Manager: {project.personnel.manager.name}</Typography>
                    </Box>
                </Box>
                <Box
                    sx={{
                        'marginTop': '1rem'
                    }}
                >
                    <Box>
                        <Typography variant={'body1'}>Description: {project.description}</Typography>
                    </Box>
                </Box>
                <Box>
                    <NavLink
                        to={`/projects/${project._id}`}
                    >
                        More
                    </NavLink>
                </Box>
            </Box>
        </Box> : null
    );
};