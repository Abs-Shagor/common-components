import { createContext, useContext, useState } from 'react';
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AuthContext } from './AuthProvider';
import { toast } from 'react-toastify';
import { useEffect } from 'react';


// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext(null);
const API_URL = import.meta.env.VITE_API_URL;

const UserProvider = ({ children }) => {
    const queryClient = useQueryClient();
    const { user } = useContext(AuthContext);

    // get one
    const id = user?.uid;
    const { isLoading: isUserLoading, data: user1, isError: isUserError } = useQuery(
        {
            queryKey: ['user', id],
            queryFn: async () => {
                const res = await axios.get(`${API_URL}/users/${id}`);
                return res.data;
            },
            enabled: !!id, // Only fetch when this id user exists
        }
    )

    // post one
    const mutationUser = useMutation(
        {
            mutationFn: async (data1) => {
                const res = await axios.post(`${API_URL}/addUser`, data1);
                return res.data;
            }
        }
    )
    function handleAddUser(event, firebaseUser) {
        if (event) event.preventDefault();
        const id = firebaseUser.uid;
        const name = event?.target?.name?.value || firebaseUser?.displayName || 'Not set yet';
        const email = event?.target?.email?.value || firebaseUser?.email || 'Not set yet';
        const userData = {
            _id: id,
            displayName: name,
            email: email,
            position: 'user',
            phone: 'Not set yet',
            address: 'Not set yet',
            updatedAt: new Date().toISOString(),
            createdAt: new Date().toISOString()
        }

        axios.get(`${API_URL}/users/${id}`)
            .then(response => {
                // User exists in MongoDB, proceed with login
            })
            .catch(error => {
                if (error.response?.status === 404) {
                    mutationUser.mutate(userData); // creating new user as the user doesn't exist
                }
            });
    }

    // update one
    const mutationUpdate = useMutation(
        {
            mutationFn: async ({ userData, id }) => {
                const res = await axios.patch(`${API_URL}/users/${id}`, userData);
                return res.data;
            },
            onSuccess: () => {
                toast.success("Updated successfully!");
                queryClient.invalidateQueries(['user']); // this will refetch the updated data
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || 'update failed!');
            }
        }
    )
    function handleUpdate(event) {
        event.preventDefault();
        const name = event?.target.name.value;
        const email = event?.target.email.value || user.email;
        const phone = event?.target.phone.value;
        const position = event?.target.position.value;
        const address = event?.target.address.value;
        const userData = {
            displayName: name,
            email: email,
            position: position,
            phone: phone,
            address: address,
            updatedAt: new Date().toISOString()
        }

        mutationUpdate.mutate({ userData, id });
    }


    // JWT related API
    useEffect(() => {
        if (user) {
            const data = { email: user.email };
            axios.post(`${API_URL}/jwt`, data, { withCredentials: true })
                .then(res => console.log('JWT set:', res.data))
                .catch(error => console.log('JWT error:', error));
        }
    }, [user]); // Runs only when user changes



    /* passing all data through Context  */
    const All_data = { isUserLoading, user1, isUserError, handleAddUser, handleUpdate };

    return (
        <UserContext.Provider value={All_data}>
            {children}
        </UserContext.Provider>
    );
};


export default UserProvider;
