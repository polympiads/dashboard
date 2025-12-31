import { useMatches } from "react-router-dom";

export interface Handle {
  menuKey?: string;
}

export default function useHandles (): Handle[] {
    const matches = useMatches();

    return matches.map((match) => {
        return match.handle as Handle;
    });
}
