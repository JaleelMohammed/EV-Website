import './background.css'
import video1 from './../../assets/video1.mp4'
// import arrow from './../../assets/ar.png'
import image1 from './../../assets/image1.png'
import image2 from './../../assets/image2.png'
import image3 from './../../assets/image3.png'


export const Background = ({playstatus,heroCount}) => {
  if(playstatus){
    return(
        <video className='bg' autoPlay loop muted>
            <source  src={video1} type='video/mp4'/>
        </video>
    )
  }
  else if(heroCount===0){
    return <img src={image1} alt="" className='bg fade-in' />
  }
  else if(heroCount===1){
    return <img src={image2} alt="" className='bg fade-in' />
  }
  else if(heroCount===2){
    return <img src={image3} alt="" className='bg fade-in' />
  }
  
  
}
