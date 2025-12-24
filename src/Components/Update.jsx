import axios from 'axios';
import { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import { toast } from 'react-toastify';
import { DataContext } from '../Providers/DataProvider';

const Update = () => {
    const {handleUpdate} = useContext(DataContext);

    const player = useLoaderData();
    // console.log(player._id)

    return (
        <div className=' max-w-[500px] mx-auto border border-gray-400 p-10 rounded-sm'>
            <h3 className='text-[30px] font-semibold text-center mb-10 '>Update Player Info.</h3>

            <form onSubmit={(event) => handleUpdate(event, player._id)} className='  grid gap-5'>
                <input type="text" name="name" id="" required placeholder='Enter Name' className='border border-gray-400 p-1 rounded-sm'    defaultValue={player.name} />
                <input type="text" name="jurcy" id="" required placeholder='Jurcy Number' className='border border-gray-400 p-1 rounded-sm' defaultValue={player.jurcy} />
                <input type="text" name="position" id="" required placeholder='Position' className='border border-gray-400 p-1 rounded-sm'  defaultValue={player.position}/>
                <button className='btn btn-primary'>UPDATE</button>
                
            </form>
        </div>
    );
};

export default Update;