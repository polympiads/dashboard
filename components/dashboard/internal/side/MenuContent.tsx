import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';

import useDashboard from '../../DashboardContext';
import { useNavigate } from 'react-router-dom';
import useHandles from '../../../../src/Handle';

export default function MenuContent() {
  const { items } = useDashboard();
  const navigate = useNavigate();

  const handles = useHandles();
  const menuKey = handles
    .map(handle => handle?.menuKey)
    .findLast(handle => handle !== undefined);

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
      <List dense>
        {items.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: 'block' }}>
            <ListItemButton selected={item.key === menuKey} onClick={() => {
              navigate(item.path);
            }}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.name} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}