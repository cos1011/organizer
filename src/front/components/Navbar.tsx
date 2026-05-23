import React, {useState} from "react";
import {Box, AppBar, Toolbar, IconButton, Typography, styled, alpha, InputBase} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';

export const Navbar: React.FC = () => {

    const [term, setTerm] = useState<string>('');

    // const handleTermChange = (e) => {
    //         e.preventDefault();
    //         setTerm(e.target.value);
    // };

    const SearchBarContainer = styled('div')(({theme}) => ({
        backgroundColor: alpha(theme.palette.common.white, 0.15)
    }));

    const StyledInputBase = styled(InputBase)(({theme}) => ({
        color: theme.palette.common.white
    }))

    return (
      <Box>
          <AppBar position={'static'}>
              <Toolbar>
                <IconButton>
                    <MenuIcon />
                </IconButton>
                <SearchBarContainer>
                    <StyledInputBase />
                </SearchBarContainer>
              </Toolbar>
          </AppBar>
      </Box>
  )
};