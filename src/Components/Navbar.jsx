import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaUser } from "react-icons/fa";
import { useContext } from 'react';
import { AuthContext } from '../Providers/AuthProvider';
import { toast } from 'react-toastify';


const Navbar = () => {
    const navigate = useNavigate();
    const { user, signout } = useContext(AuthContext);
    let providerName = user?.providerData[0]?.providerId || "";

    function handleLogout() {
        signout();
        setTimeout(() => navigate('/'), 500);
        toast.success("Logged out successfully!")
    }

    return (
        <div className=' bg-gray-200 '>
            <div className='max-w-[1282px] mx-auto flex justify-between gap-10 p-2'>
                <Link to={'/'} className='text-[20px] font-semibold '>
                    Creating Re-usuable Components
                </Link>
                <div className='flex gap-5'>
                    <NavLink to={'/players'} className='font-semibold' >ALL PLAYERS</NavLink>
                    <NavLink to={'/add'} className='font-semibold' >ADD PLAYER</NavLink>
                    <NavLink to={'/currentUser'} className='font-semibold' >CURRENT USER</NavLink>
                    <NavLink to={'/updateUser'} className='font-semibold' >UPDATE CURRENT USER</NavLink>
                </div>
                {
                    (user && (user.emailVerified || providerName === "google.com" || providerName === 'github.com')) ?
                        <button onClick={handleLogout} className='btn btn-secondary rounded-full'>Logout</button>
                        :
                        <Link to={'/login'} className='p-1 border-1 rounded-full '>
                            <FaUser className='text-[#003D20] w-7 h-7 rounded-full' />
                        </Link>
                }
            </div>
        </div>
    );
};

export default Navbar;