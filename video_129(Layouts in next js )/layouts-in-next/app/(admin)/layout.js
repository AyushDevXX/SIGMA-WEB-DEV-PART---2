import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Admin : facebook - connect with people and world around you",
    description: "Admin Page : facebook is a good app to connect with people ",
};

export default function AdminLayout({ children }) {
    return (
        <>
        <span>Admin Navbar</span>
            {children}
        </>
    );
}
