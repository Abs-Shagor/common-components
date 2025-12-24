import { createContext } from 'react';
import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';


// eslint-disable-next-line react-refresh/only-export-components
export const DataContext = createContext(null);

// we secure the URL(ex. http://localhost:3000 or the domain of server(ex. vercel) after deploy) in the .env file
// so, make a .env file and store url like: VITE_API_URL = http://localhost:3000
const API_URL = import.meta.env.VITE_API_URL;


const DataProvider = ({ children }) => {
    const queryClient = useQueryClient();

    // get all
    const { isLoading, data, isError } = useQuery(
        {
            queryKey: ['players'],
            queryFn: async () => {
                const res = await axios.get(`${API_URL}/players`, { withCredentials: true});
                return res.data;
            }
        }
    )

    // post one
    const mutationPost = useMutation(
        {
            mutationFn: async (data1) => {
                const res = await axios.post(`${API_URL}/addplayer`, data1);
                return res.data;
            },
            onSuccess: () => {
                toast.success("added successfully!");
                queryClient.invalidateQueries(['players']); // this will refetch the updated data
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || 'Add failed!');
            }
        }
    )
    function handlePost(event) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        const data1 = Object.fromEntries(formData.entries());

        mutationPost.mutate(data1);
    }

    // delete one
    const mutationDelete = useMutation(
        {
            mutationFn: async (id) => {
                const res = await axios.delete(`${API_URL}/players/${id}`);
                return res.data;
            },
            onSuccess: () => {
                toast.success("Deleted successfully!");
                queryClient.invalidateQueries(['players']); // this will refetch the updated data
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || 'Delete failed!');
            }
        }
    )
    function handleDelete(id) {
        Swal.fire({
            icon: 'warning',
            iconColor: '#d33',
            title: 'Are you sure?',
            text: 'This will be deleted!',
            confirmButtonText: 'Yes, delete',
            confirmButtonColor: '#d33',
            showCancelButton: true,
            cancelButtonText: 'Cancel',
            cancelButtonColor: '#3085d6',
            background: '#f7f7f7',
            reverseButtons: true,
            focusCancel: true
        }).then((result) => {
            if (result.isConfirmed) {
                mutationDelete.mutate(id);
            }
        });
    }

    // update one
    const mutationUpdate = useMutation(
        {
            mutationFn: async ({ data1, id }) => {
                const res = await axios.put(`${API_URL}/players/${id}`, data1);
                return res.data;
            },
            onSuccess: () => {
                toast.success("Updated successfully!");
                queryClient.invalidateQueries(['players']); // this will refetch the updated data
            },
            onError: (error) => {
                toast.error(error.response?.data?.message || 'update failed!');
            }
        }
    )
    function handleUpdate(event, id) {
        event.preventDefault();
        const form = event.target;
        const formData = new FormData(form);
        const data1 = Object.fromEntries(formData.entries());

        mutationUpdate.mutate({ data1, id });
    }


    /* passing all data through Context  */
    const All_data = { players: data || [], isLoading, isError, handlePost, handleDelete, handleUpdate };

    return (
        <DataContext.Provider value={All_data}>
            {children}
        </DataContext.Provider>
    );
};

export default DataProvider;