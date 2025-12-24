import React from 'react';
import { toast } from 'react-toastify';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';

const Root = () => {
    function handleClick() {
        toast.success('ok');
    }

    return (
        <div>
            <Navbar></Navbar>
            <div className='max-w-[1280px] mx-auto my-10 '>
                
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Root;