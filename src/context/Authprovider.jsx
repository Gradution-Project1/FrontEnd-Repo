import { createContext, useState } from "react";

export const Authcontext = createContext(null);

export default function Authprovider({ children }) {
    const [token, settoken] = useState(() => localStorage.getItem("accessToken"));

    return (
        <Authcontext.Provider value={{ token, settoken }}>
            {children}
        </Authcontext.Provider>
    );
}