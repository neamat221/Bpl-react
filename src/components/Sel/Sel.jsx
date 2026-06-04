import React from 'react';

const Sel = () => {
    return (
        <div className='max-w-[1200px] mx-auto'>
            <div className='border-2 border-amber-300 flex justify-between items-center rounded-xl'>
                <div className='flex justify-between items-center p-2'>
                    <img className='w-[30px] h-[30px] rounded-lg' src="https://upload.wikimedia.org/wikipedia/commons/4/43/Babar_azam_2023.jpg" alt="" />

                    <div className='ml-2'>
                        <p className='font-bold '>Tamim Iqbal</p>
                        <p>Left Batter</p>
                    </div>
                </div>
                <div>
                    <img className='w-[20px] h-[20px]' src="https://i.ibb.co.com/Gf8Zrr6H/images-q-tbn-ANd9-Gc-RIi8mk-QQi-S-GUH9nq6-SUP8v2r-Vj7c-LQEjzx-Q-s.png" alt="" />
                </div>
            </div>
        </div>
    );
};

export default Sel;