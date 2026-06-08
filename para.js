// const my=document.getElementById("demo");
// my.innerHTML="Hellow World";


// const element=document.getElementById("demo");
// document.getElementById("dem").innerHTML="the text from the intro paragraph is " +element.innerHTML;
// const element=document.getElementsByTagName("p");
// document.getElementById("demo").innerHTML=" the text in first paragraph " +element[1].innerHTML;

// const my=document.getElementsByTagName("p");

// document.getElementById("dem").innerHTML=" Hello World " +my[0].innerHTML;

// const item=document.querySelectorAll(".demo");
// item[0].innerHTML="Hello"

// const x=document.querySelectorAll("p.demo")
// document.getElementById("dem").innerHTML="the First paragraph"+x[0].innerHTML;

// let p=document.getElementById("demo").src="https://picsum.photos/800/600"

//  function ko()
//   {
//   let k=document.getElementById("dem").style.color="red"
//   }
// function ko()
// {
//   let k=document.getElementById("dem").style.visibility="hidden"
// }
// function ko1()
// {
//    let p= document.getElementById("dem").style.visibility="visible"
// }

function validate()
{
    let x=document.forms["my"]["fname"].value;
    if(x=="")
    {
        alert("Name must be filled out");
        return false;
        
    }
}