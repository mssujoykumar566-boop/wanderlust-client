'use client';
import { authClient } from '@/lib/auth-client';
import { Avatar, Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';


const Navbar = () => {

     const { 
        data: session, 
        
    } = authClient.useSession() 
    
    const user = session?.user
   


    const handleLogout = async () => {
        await authClient.signOut();
    }
    return (
        <div className='bg-white py-3'>
            <nav className='flex items-center justify-between max-w-6xl mx-auto '>
            <ul className='flex gap-5'>
                <li> <Link href={'/'}>Home</Link></li>
                <li> <Link href={'/destinations'}>Destinations</Link></li>
                <li> <Link href={'/my-bookings'}>My Bookings</Link></li>
                <li> <Link href={'/add-destination'}>Add Destination</Link></li>
            </ul>

            <div>
                <Image src={'/assets/Wanderlast.png'} width={150} height={150} alt='logo'/>
            </div>

             <ul className='flex items-center gap-5'>
                <li> <Link href={'/profile'}>Profile</Link></li>
               { user ? <>
               <li> <Avatar>
                <Avatar.Image referrerPolicy='no-referrer' alt="John Doe" src={ user?.image } />
                <Avatar.Fallback>{user?.name.charAt(0)}</Avatar.Fallback>
                 </Avatar></li>
               <li> <Button size='sm' onClick={handleLogout} variant='danger' className={'rounded-none'}>Logout</Button></li>
               </> : <>
                <li> <Link href={'/login'}>Login</Link></li>
                <li> <Link href={'/signup'}>Sign Up</Link></li>
                </>}
            </ul>

        </nav>
        </div>
    );
};

export default Navbar;