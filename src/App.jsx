import { useState } from 'react';
import './index.css';
import Active from './components/active';

function App() {
const[activeIndex,setActiveIndex]=useState(0);

const cards=[
  {
    number:23,title:"All Courses",description:"courses you're powering <br/> through right now."
  },
  {
    number:"05",title:"Upcoming Courses",description:"exciting new courses<br/> waiting to boost your skills."
  },
  {
    number:10,title:"Ongoing Courses",description:"currently happening—don't<br/> miss out on the action!"
  },
];

  return (
   <div className='container'>
   <div className='title'>Note: Click the cards to view the animation</div>
   <div className='default'>
    <div className='stats'>
      <div className='text'>
        <div className='text-1'>Explore our classes and master trending skills!</div>
        <div className='text-2'>Dive Into <text>What's Hot Right Now!</text> 🔥</div>
      </div>
      <div className='card'>
        {cards.map((card, index) => (
          <Active
          key={index}
          number={card.number}
          title={card.title}
          description={card.description}
          index={index}
          isActive={index===activeIndex}
          onClick={()=>
            setActiveIndex(index)
          }
          />
        ))
        }
      </div>
    </div>
   </div>
   </div>
  )
}

export default App
