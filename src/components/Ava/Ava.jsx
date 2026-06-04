import React, { use } from 'react';
import PC from '../PC/PC';

const Ava = ({ playersPromise, setAb, ab, setParPla,parPla }) => {
    const useData =  use(playersPromise);
    console.log(useData);
    return (
        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-10'>
                {
                    useData.map(player => <PC setParPla={setParPla} parPla={parPla} ab={ab} setAb={setAb} player={player}></PC>)
                }




            
        </div>
    );
};

export default Ava;  