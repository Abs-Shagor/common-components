import { useContext } from 'react';
import { Link, useLoaderData } from 'react-router-dom';
import { DataContext } from '../Providers/DataProvider';

const PlayerDetails = () => {
    const { handleDelete } = useContext(DataContext);
    const player = useLoaderData();
    return (
        <div>
            <div key={player._id} className='max-w-[400px] p-5 bg-gray-300 rounded-lg grid gap-5  ' >
                <p className='text-[20px] font-semibold'>Player Details</p>
                <p>Name: {player.name} </p>
                <p>Jurcy Number: {player.jurcy} </p>
                <p>Position: {player.position} </p>

                <div className='flex gap-5'>
                    <Link to={`/update/${player._id}`} className='btn btn-primary text-white'>Update</Link>
                    <button onClick={() => handleDelete(player._id)} className='btn bg-red-500 text-white'>Delete</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerDetails;