import { useContext } from 'react';
import { DataContext } from '../Providers/DataProvider';

const Add = () => {

    const {handlePost} = useContext(DataContext);

    return (
        <div className=' max-w-[500px] mx-auto border border-gray-400 p-10 rounded-sm'>
            <h3 className='text-[30px] font-semibold text-center mb-10 '>Add New Player</h3>

            <form onSubmit={handlePost} className='  grid gap-5'>
                <input type="text" name="name" id="" required placeholder='Enter Name' className='border border-gray-400 p-1 rounded-sm' />
                <input type="text" name="jurcy" id="" required placeholder='Jurcy Number' className='border border-gray-400 p-1 rounded-sm' />
                <input type="text" name="position" id="" required placeholder='Position' className='border border-gray-400 p-1 rounded-sm' />
                <button className='btn btn-primary'>ADD</button>
                
            </form>
        </div>
    );
};

export default Add;