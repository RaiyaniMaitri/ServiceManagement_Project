'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export type UserRole = 'hod' | 'requestor' | 'technician' | null;


interface UserIdentity {
    userId: number;
    name: string;
    role: UserRole;
    staffId: number | null;
}

interface UserContextType {
    user: UserIdentity | null;
    role: UserRole; // Helper getter
    login: (identity: UserIdentity) => void;
    logout: () => void;
    setRole: (role: UserRole) => void; // Keeping for backward compatibility temporarily
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserIdentity | null>(null);
    const pathname = usePathname();

    // Persist user in localStorage to survive refreshes
    useEffect(() => {
        const savedUser = localStorage.getItem('user_identity');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const login = (identity: UserIdentity) => {
        setUser(identity);
        localStorage.setItem('user_identity', JSON.stringify(identity));
        localStorage.setItem('user_role', identity.role || '');
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user_identity');
        localStorage.removeItem('user_role');
    };

    // Backward compatibility wrapper
    const setRole = (newRole: UserRole) => {
        if (newRole) {
            login({ userId: 0, name: 'Guest', role: newRole, staffId: null });
        } else {
            logout();
        }
    };

    return (
        <UserContext.Provider value={{ user, role: user?.role || null, login, logout, setRole }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
