import React, { useContext } from 'react';
import { AuthContext } from '../Providers/AuthProvider';
import { UserContext } from '../Providers/UserProvider';

const CurrentUser = () => {

    const {user} = useContext(AuthContext);
    const {user1} = useContext(UserContext);

    return (
        <div>
            <h3 className='text-[20px] font-semibold '>Current User Information from Database</h3>
            <p>Name: {user?.displayName || user1?.displayName} </p>
            <p>Email: {user?.email || user1?.email} </p>
            <p>Position: {user1?.position} </p>
            <p>Phone: {user1?.phone} </p>
            <p>Address: {user1?.address} </p>
            <p>Last Updated: {user1?.updatedAt} </p>
            <p>Registered: {user1?.createdAt} </p>
        </div>
    );
};

export default CurrentUser;