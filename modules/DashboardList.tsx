import { DashboardTarget } from "../components/dashboard/DashboardContext";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export function getDashboardTargets (): DashboardTarget[] {
    return [
        {
            path : '/dashboard/auth',
            key  : 'auth',

            name : "Authentication",
            desc : "Users & permissions",

            avatar: <AccountCircleIcon />
        }
    ];
}
