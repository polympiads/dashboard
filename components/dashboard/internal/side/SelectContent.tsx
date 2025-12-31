import * as React from 'react';
import MuiAvatar from '@mui/material/Avatar';
import MuiListItemAvatar from '@mui/material/ListItemAvatar';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListSubheader from '@mui/material/ListSubheader';
import Select, { SelectChangeEvent, selectClasses } from '@mui/material/Select';
import Divider from '@mui/material/Divider';
import { styled } from '@mui/material/styles';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DevicesRoundedIcon from '@mui/icons-material/DevicesRounded';
import SmartphoneRoundedIcon from '@mui/icons-material/SmartphoneRounded';
import ConstructionRoundedIcon from '@mui/icons-material/ConstructionRounded';
import useDashboard from '../../DashboardContext';
import { useNavigate } from 'react-router-dom';

const Avatar = styled(MuiAvatar)(({ theme }) => ({
  width: 28,
  height: 28,
  backgroundColor: (theme.vars || theme).palette.background.paper,
  color: (theme.vars || theme).palette.text.secondary,
  border: `1px solid ${(theme.vars || theme).palette.divider}`,
}));

const ListItemAvatar = styled(MuiListItemAvatar)({
  minWidth: 0,
  marginRight: 12,
});

export default function SelectContent() {
  const { targets, currentKey } = useDashboard();
  const navigate = useNavigate();

  const items = targets.map((target) => {
    return (
      <MenuItem value={target.key}>
        <ListItemAvatar>
          <Avatar alt={target.name}>
            {target.avatar}
          </Avatar>
        </ListItemAvatar>
        <ListItemText primary={target.name} secondary={target.desc} />
      </MenuItem>
    );
  });
  
  const handleChange = (event: SelectChangeEvent) => {
    const newKey = event.target.value;
    
    for (let target of targets) {
      if (target.key === newKey) {
        navigate(target.path);
        return ;
      }
    }
  };

  return (
    <Select
      labelId="company-select"
      id="company-simple-select"
      value={currentKey}
      onChange={handleChange}
      displayEmpty
      inputProps={{ 'aria-label': 'Select company' }}
      fullWidth
      sx={{
        maxHeight: 56,
        width: 215,
        '&.MuiList-root': {
          p: '8px',
        },
        [`& .${selectClasses.select}`]: {
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
          pl: 1,
        },
      }}
    >
      {...items}
    </Select>
  );
}