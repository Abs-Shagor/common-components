import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { DataContext } from '../Providers/DataProvider';

const Players = () => {
    const {players, isLoading, isError, handleDelete} = useContext(DataContext);
    
    if(isLoading) return <div>Loading...</div>
    if(isError) return <div>Error</div>

    return (
        <div className='grid grid-cols-3 gap-10'>
            {
                players.map(player => {
                    return (
                        <div key={player._id} className='max-w-[400px] p-5 bg-gray-300 rounded-lg grid gap-5  ' >
                            <p>Player Name: {player.name} </p>
                            <p>Jurcy Number: {player.jurcy} </p>

                            <Link to={`/details/${player._id}`} className='btn btn-outline'>Details</Link>
                            <Link to={`/update/${player._id}`} className='btn btn-primary text-white'>Update</Link>
                            <button onClick={() => handleDelete(player._id)} className='btn bg-red-500 text-white'>Delete</button>
                        </div>
                    )
                })
            }
        </div>
    );
};

export default Players;