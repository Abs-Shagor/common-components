import { useContext, useEffect } from 'react';
import { AuthContext } from '../Providers/AuthProvider';
import { FaEdit } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { UserContext } from '../Providers/UserProvider';

const UpdateCurrentUser = () => {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    const { user1, handleUpdate } = useContext(UserContext);


    return (
        <div className='  bg-green-50 border border-[#93c0b4] sm:border-white shadow2 rounded-2xl p-5'>

            <form onSubmit={handleUpdate} className="grid gap-5 p-5">
                <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                        <p className="text-[#007456] mb-2">Full Name</p>
                        <input type="text" name="name" placeholder="Enter name" required defaultValue={user?.displayName || user1?.displayName || 'Full name'} className="w-full bg-white text-[14px] text-[#003D20] shadow-[0_0_1px_#9f9494] rounded-sm outline-none focus:ring-1 focus:ring-[#9f9494] transition placeholder-gray-400 p-2" />
                    </div>
                    <div>
                        <p className="text-[#007456] mb-2">Position</p>
                        <input type="text" name="position" placeholder="Enter Position" required defaultValue={user1?.position || 'Job Seeker'} className="w-full bg-white text-[14px] text-[#003D20]  shadow-[0_0_1px_#9f9494] rounded-sm outline-none focus:ring-1 focus:ring-[#9f9494] transition placeholder-gray-400 p-2" />
                    </div>
                    <div>
                        <p className="text-[#007456] mb-2">Email</p>
                        <input type="email" name="email" placeholder="Enter Email" required readOnly defaultValue={user?.email || user1?.email|| "hide@gmail.com"} className="w-full bg-white text-[14px] text-[#003D20] shadow-[0_0_1px_#9f9494] rounded-sm outline-none focus:ring-1 focus:ring-[#9f9494] transition placeholder-gray-400 p-2" />
                    </div>
                    <div>
                        <Link to={'/forgotPasswordPage1'} className="text-[#007456] mb-2 flex items-center gap-1">Password<FaEdit className='text-[#003D20] ' /></Link>
                        <input type="password" name="password" placeholder="Password" required readOnly defaultValue={'********'} className="w-full bg-white text-[14px] text-[#003D20] shadow-[0_0_1px_#9f9494] rounded-sm outline-none focus:ring-1 focus:ring-[#9f9494] transition placeholder-gray-400 p-2" />
                    </div>
                    <div>
                        <p className="text-[#007456] mb-2">Phone</p>
                        <input type="text" name="phone" placeholder="Enter Phone Number" required defaultValue={user1?.phone || '+880 XXXXXXXX'} className="w-full bg-white text-[14px] text-[#003D20] shadow-[0_0_1px_#9f9494] rounded-sm outline-none focus:ring-1 focus:ring-[#9f9494] transition placeholder-gray-400 p-2" />
                    </div>
                    <div>
                        <p className="text-[#007456] mb-2">Address</p>
                        <input type="text" name="address" placeholder="Enter Address" required defaultValue={user1?.address || 'Your address'} className="w-full bg-white text-[14px] text-[#003D20] shadow-[0_0_1px_#9f9494] rounded-sm outline-none focus:ring-1 focus:ring-[#9f9494] transition placeholder-gray-400 p-2" />
                    </div>
                </div>

                <div className='flex items-center gap-2 sm:gap-3'>
                    <button type='button' onClick={() => navigate('/')} className="max-w-[200px] btn bg-green-50 hover:bg-[#007456] text-[#016147] shadow-[0_1px_2px_#007456] hover:text-white rounded-3xl block ml-auto sm:mt-5">Cancel</button>
                    <button className="max-w-[200px] btn bg-[#007456] hover:bg-[#016147] text-white shadow-[0_1px_2px_#007456] hover:text-white rounded-full block  sm:mt-5"> Save Changes </button>
                </div>
            </form>
        </div>
    );
};

export default UpdateCurrentUser;