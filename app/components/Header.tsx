'use client'
import { cn } from '@/lib/utils';
import Link from 'next/link'
import { usePathname } from 'next/navigation';

import { SiTradingview } from "react-icons/si";

const Header = () => {
    const pathname = usePathname();



    return (
        <header>
            <div className='main-container inner'>
                <Link href='/'>
                    <SiTradingview width={140} height={60} />
                </Link>
                <nav>
                    <Link href='/' className={cn('nav-link', { 'is-active': pathname === '/', 'is-home': true })}>Home</Link>
                    <p>Search Modal</p>

                    <Link href='/' className={cn('nav-link', { 'is-active': pathname === '/coins' })}>All Coins</Link>

                </nav>
            </div>
        </header>

    )
}

export default Header