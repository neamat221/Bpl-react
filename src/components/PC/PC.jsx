import React, { useState } from 'react';

const PC = ({player,setAb,ab,parPla,setParPla}) => {
    const [isSelected,setIsSelected] = useState(false)


    return (
        <div className="card bg-base-100 w-96 shadow-sm p-4">
  <figure>
    <img 
        className='w-full h-[300px] '
      src={player.player_image}
      alt="Shoes" 

      />
      
  </figure>
  


  <div className="card-body">
    <div className="flex items-center gap-3">
  <img
    className="w-12 h-12 rounded-full"
    src="https://i.ibb.co.com/7Jv61FhL/images-q-tbn-ANd9-Gc-REURSKMlj-VXEm57-Du-In-U5l-TToy-Hcai-Ym-Wnm-A-s.png"
    alt="Shakib Al Hasan"
  />
  <h2 className="card-title">{player.player_name}</h2>
</div>


    {/* <h2 className="card-title">Shakib Al Hasan</h2> */}
    

    <div className="flex justify-between">
        <div className="flex ">
            <img className="w-5 h-5" src="https://i.ibb.co.com/NdJkgZcz/images-q-tbn-ANd9-Gc-SCHKhf06c40e7k-U71ytdb5-Ne-K41-XAIAnybj-Qb-I221-J7w-s.png" alt="" />
            <span>{player.player_country}</span>
        </div>
        
        <div>
            <button className="btn btn-sm">{player.playing_role}</button>

        </div>
        
    </div>
    <div className="border-t-2 border-gray-200 my-2">

    </div>



    <div>
        <div className="flex justify-between">
            <div>
                <span className="font-bold">Ratting </span>
                
            </div>
            <div>
                <p>{player.Rating}</p>
            </div>
        </div>
    </div>



    <div>
        <div className="flex justify-between">
            <div>
                <span className="font-bold">Batsman </span>
                
            </div>
            <div>
                <p>{player.batting_style}</p>
            </div>
        </div>
    </div>

    <div>
        <div className="flex justify-between">
            <div>
                <span className="font-bold">Bowler </span>
                
            </div>
            <div>
                <p>{player.bowling_style}</p>
            </div>
        </div>
    </div>



    <div>
        <div className="flex justify-between">
            <div>
                <span className="font-bold">Price:${player.price} </span>
                
            </div>
            <div>
                <button disabled={(isSelected)} onClick={()=>{setIsSelected(true)
                    setAb(ab-player.price)
                }} className="btn btn-sm">{isSelected===true?"Selected":"Choose Player"}</button>
            </div>
        </div>
    </div>



    





    
  </div>
            </div> 
    );
};

export default PC;