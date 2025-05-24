import React from 'react'
import Section from './Section'

const Hero = () => {
    const data=[
        {
            title:"Trending songs",
            songs:[
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd"
                },
                {
                    songName:"Minnalvala",
                    description:"Jakes Bejoy,Sid sritam,Sithara",
                    image:"https://i.scdn.co/image/ab67616d00001e0253f2d998838adb02dda39391"
                },
                {
                    songName:"2 Khatole",
                    description:"Masoom Sharma,Manjeet Mor,Chahal Saab",
                    image:"https://i.scdn.co/image/ab67616d00001e024e081a1db1702e9019d40a3b"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e022557d7b4bf9ca1c289f40e97"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e029d9fe11790ebeff123b0b201"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02e7a80f2e7ff3ef311f16a442d"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd"
                }
            
                
            ]
        },
        {
            title:"popular albums and singers",
            songs:[
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67616d00001e026404721c1943d5069f0805f3"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02707ea5b8023ac77d31756ed4"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02a5183fa4b99bcec1f506418d"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67616d00001e021344800458a38197bfc721f3"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67616d00001e02773c5f60bcb309ef8802e4ef"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e0283141000ee8ce3b893a0b425"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67616d00001e02a8a265a71476dde18524e517"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67616d00001e02aad3f4b601ae8763b3fc4e88"
                }
            ]
        },
        {
            title:"Popular Artist",
            songs:[
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616100005174cb6926f44f620555ba444fca"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab676161000051745ba2d75eb08a2d672f9b69b7"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616100005174b19af0ea736c6228d6eb539c"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67616100005174b69f6182a27407318b632a5f"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab6761610000517490b6c3d093f9b02aad628eaf"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67616100005174c40600e02356cc86f0debe84"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd"
                }
            ]
        },
        {
            title:"Popular Radio",
            songs:[
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://pickasso.spotifycdn.com/image/ab67c0de0000…/dt/v1/img/radio/artist/70B80Lwx2sxti0M1Ng9e8K/en"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://pickasso.spotifycdn.com/image/ab67c0de0000…/dt/v1/img/radio/artist/4fEkbug6kZzzJ8eYX6Kbbp/en"
                },
                {
                    songName:"2 Khatole",
                    description:"Masoom Sharma,Manjeet Mor,Chahal Saab",
                    image:"	https://pickasso.spotifycdn.com/image/ab67c0de0000…/dt/v1/img/radio/artist/2FKWNmZWDBZR4dE5KX4plR/en"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://pickasso.spotifycdn.com/image/ab67c0de0000deef/dt/v1/img/radio/artist/2ae6PxICSOZHvjqiCcgon8/en"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://pickasso.spotifycdn.com/image/ab67c0de0000…/dt/v1/img/radio/artist/0oOet2f43PA68X5RxKobEy/en"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67616d00001e02bd7e1592d75a9ad8d211debd"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://pickasso.spotifycdn.com/image/ab67c0de0000…/dt/v1/img/radio/artist/0GF4shudTAFv8ak9eWdd4Y/en"
                }
            ]
        },
        {
            title:"India's best",
            songs:[
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67706f000000029231d2604efc679e47f7e82f"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67706f00000002baf87fa47b70215fb7adf099"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67706f000000026a7085f4ab2d90bc57280994"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67706f00000002f9498ab95ff8d66c8de106e9"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67706f000000029528f6707bdd37467b98824a"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"	https://i.scdn.co/image/ab67706f0000000241d850fa743e1ebf012a686e"
                }
                ,  {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67706f00000002ed9af7974cb083220f850e72"
                },
                {
                    songName:"Qatal",
                    description:"Guru Randhawa,Sanjoy,Gill Machhai",
                    image:"https://i.scdn.co/image/ab67706f00000002665f3dd41399b0e59bf827ac"
                }
            ]
        }
       
    ]
  return (
    <div>
    
        {
            data.map((ele)=>(
                <Section data={ele} isCircle={ele.title === "Popular Artist"}
                 />
                
            ))
        }
    </div>
  )
}

export default Hero