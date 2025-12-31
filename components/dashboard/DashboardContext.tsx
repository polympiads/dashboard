import { createContext, JSX, useContext } from "react";
import { getDashboardTargets } from "../../modules/DashboardList";

export type DashboardTarget = {
    path: string;
    key:  string;

    name: string;
    desc: string;

    avatar: JSX.Element;
};

export type MenuItem = {
    key:  string;
    path: string;
    name: string;
    icon: JSX.Element;
};

export type DashboardContextType = {
    targets: DashboardTarget[];

    currentKey: string;
    items: MenuItem[];
};

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider ({
            children, currentKey, items
        }: {
            children: JSX.Element,
            currentKey: string,
            items: MenuItem[]
        }) {

    const context: DashboardContextType = {
        targets: getDashboardTargets(),
        currentKey: currentKey,
        items: items
    };

    return <DashboardContext.Provider value={context}>
        {children}
    </DashboardContext.Provider>
}

export default function useDashboard () {
    const context = useContext(DashboardContext);

    if (context === undefined) {
        throw new Error('useDashboard must be used within a DashboardProvider');
    }

    return context;
}
