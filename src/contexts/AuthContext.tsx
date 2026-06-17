import React, { createContext, useContext, useState } from "react";

export type ProfileType = {
  name: string;
  village: string;
  land: string;
  crop: string;
  soil: string;
  irrigation: string;
  weather?: any;
};

type AuthContextType = {
  profile: ProfileType | null;
  setProfile: (p: ProfileType | null) => void;
};

const AuthContext = createContext<AuthContextType>({
  profile: null,
  setProfile: () => {},
});

export const AuthProvider = ({ children }:any) => {
  const [profile, setProfile] = useState<ProfileType | null>(null);

  return (
    <AuthContext.Provider value={{ profile, setProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
