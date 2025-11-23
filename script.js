let arr=[
    {
    img:"https://i.pinimg.com/1200x/23/c3/6b/23c36b997f4facf89386e9674692b445.jpg",
    story:"https://i.pinimg.com/736x/16/02/f1/1602f1a884f9a759dcfc30fcc59531ce.jpg"
    }
    ,
    {
        img:"https://i.pinimg.com/736x/23/24/53/232453e6b759d9b529ea7af7714f1a5a.jpg",
        story:"https://i.pinimg.com/736x/b7/f1/a9/b7f1a93358548c4237bfad9b3dd24c91.jpg",
    },
    {
        img:"https://i.pinimg.com/736x/68/4b/a7/684ba7906b9c812d337a6a82cf58ebcd.jpg",
        story:"https://i.pinimg.com/1200x/48/1c/66/481c667c3460e50d1d8222558c275b4c.jpg",
    },
    {
        img:"https://i.pinimg.com/736x/d4/01/ba/d401baed269c3700a77ebc422925acd5.jpg",
        story:"https://i.pinimg.com/1200x/48/1c/66/481c667c3460e50d1d8222558c275b4c.jpg",
    },
    {
        img:"https://i.pinimg.com/736x/45/2f/b0/452fb0f1d703e5dd2809efc0253a854e.jpg",
        story:"https://i.pinimg.com/736x/bd/09/28/bd09286947fbf7f4f29113467d72ea78.jpg",
    },
    {
        img:"https://i.pinimg.com/1200x/b5/a5/8f/b5a58f1b91f84bdd9482a4e2849fcdf0.jpg",
        story:"https://i.pinimg.com/736x/41/27/bd/4127bdb24f29a6f5634fb1612f2e50e2.jpg",
    }
]
let cluster="";
arr.forEach((el,ind)=>{
    cluster +=`<div class="storys">
                    <img id="${ind}" src="${el.img}" alt="">
                </div>`
})
document.querySelector(".story").innerHTML=cluster;
document.querySelector(".story").addEventListener("click",(dets)=>{
    let full=document.querySelector(".full-screen");
    full.style.display="block";
    full.style.backgroundImage=`url(${arr[dets.target.id].story})`;
    setTimeout(() => {
        full.style.display="none";
    }, 3000);    
})




