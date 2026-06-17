import React, { createContext, useState, useContext } from "react";


const NotificationContext = createContext<any>(null);


export const NotificationProvider = ({ children }: any) => {
const [notifications, setNotifications] = useState<string[]>([
"Rain expected tomorrow",
"New fertilizer subsidy announced",
]);


const addNotification = (msg: string) => {
setNotifications((prev) => [msg, ...prev]);
};


return (
<NotificationContext.Provider
value={{ notifications, addNotification }}
>
{children}
</NotificationContext.Provider>
);
};


export const useNotifications = () => useContext(NotificationContext);