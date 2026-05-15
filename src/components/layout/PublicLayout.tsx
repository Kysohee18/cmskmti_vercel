import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { settings } from '@/data/mockData';

export default function PublicLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-neutral-900 transition-colors duration-300">
            <Navbar settings={settings} />
            <main className="flex-grow">
                {children}
            </main>
            <Footer settings={settings} />
        </div>
    );
}
