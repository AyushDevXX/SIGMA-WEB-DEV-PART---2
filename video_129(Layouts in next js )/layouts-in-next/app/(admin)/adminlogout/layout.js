import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Admin-logout : facebook - connect with people and world around you",
    description: "Admin logout Page : facebook is a good app to connect with people ",
};

export default function AdminLayout({ children }) {
    return (
        <>
        <span>Logout Admin</span>
            {children}
        </>
    );
}
