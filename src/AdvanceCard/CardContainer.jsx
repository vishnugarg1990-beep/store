import React from 'react'
import First from './First'
import Second from './Second'
import Third from './Third'
import Cards from './Cards'

const CardContainer = () => {
      const CardBox = [
        {
        imgAdd:"1.webp",
        color:"danger",
        type:"Seo Team",
        title:"SEO Optimized",
        des:"Our designs follow SEO best practices, improving visibility on search engines and helping your business grow organically.",
        foot:[
            {
            count:"10",
            countText:"Years"    
            },
            {
            count:"100+",
            countText:"Team"    
            },
            {
            count:"10",
            countText:"Years"    
            }
        ]  
        },
         {
        imgAdd:"2.webp",
        type:"Web Design",
          color:"warning",
        title:"Web Design Services?",
        des:"We combine creativity, technology, and strategy to deliver websites that attract, engage, and convert visitors into loyal customers.",
    foot:[
            {
            count:"10",
            countText:"Years"    
            },
            {
            count:"100+",
            countText:"Team"    
            },
            {
            count:"10+",
            countText:"Exp."    
            }
        ]  
     },
     {
        imgAdd:"3.webp",
        type:"Your Business",
          color:"primary",
        title:"Web Development",
        des:"Your website is more than just code – it’s your brand’s digital home. We focus on building websites that are powerful, easy to manage.",
        foot:[
            {
            count:"30",
            countText:"Years"    
            },
            {
            count:"130+",
            countText:"Team"    
            },
            {
            count:"40",
            countText:"Years"    
            }
        ]  
        },
         {
        imgAdd:"4.webp",
          color:"success",
        type:"Google Ads",
        title:"Google Ads Challenges",
        des:"Running ads but not seeing results? Many businesses struggle with wasted ad spend, low quality scores, and campaigns that don’t convert.",
    foot:[
            {
            count:"10",
            countText:"Years"    
            },
            {
            count:"100+",
            countText:"Team"    
            },
            {
            count:"10+",
            countText:"Exp."    
            }
        ]  
     },
     {
        imgAdd:"3.webp",
        type:"Your Business",
          color:"danger",
        title:"Web Development",
        des:"Your website is more than just code – it’s your brand’s digital home. We focus on building websites that are powerful, easy to manage.",
        foot:[
            {
            count:"30",
            countText:"Years"    
            },
            {
            count:"130+",
            countText:"Team"    
            },
            {
            count:"40",
            countText:"Years"    
            }
        ]  
        },
         {
        imgAdd:"4.webp",
        type:"Google Ads",
          color:"warning",
        title:"Google Ads Challenges",
        des:"Running ads but not seeing results? Many businesses struggle with wasted ad spend, low quality scores, and campaigns that don’t convert.",
    foot:[
            {
            count:"10",
            countText:"Years"    
            },
            {
            count:"100+",
            countText:"Team"    
            },
            {
            count:"10+",
            countText:"Exp."    
            }
        ]  
     }

    ];

  return (
    <div className='cardWraps my-5'>
    <div className='container'>
  
    <div className='row'>
       {CardBox.map((elm,ind)=><Cards key={ind} elm={elm}/>)}
    </div>
    </div>
    </div>
  )
}

export default CardContainer