//select the elements from the code
//let likeButton= document.getElementbyId("likeBtn");
//let likeCount= document.getElementbyId("likecount");

//initialize the count
let count= 0;
let islike= false;
//functions which takes in 2 numbers and adds them    return a+b;

//addEventlistener("event", eventhandler)
function handleclick(){
    if(!isliked){
        count++;
        islked= true;
LikeButton.classlist.add("liked")       
    }else{
count--
isliked= false;
    }
    likecount.textcontent = count
    LikeButton.classlist.remove("liked")
}
LikeButton.addEventListener("click",handleclick)