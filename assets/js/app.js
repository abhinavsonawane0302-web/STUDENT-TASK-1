 
const stdForm =document.getElementById("stdForm")
const fName =document.getElementById("fName")
const lName =document.getElementById("lName")
const stdEmail =document.getElementById("stdEmail")
const stdContact =document.getElementById("stdContact")
const addStd =document.getElementById("addStd")
const updatestd =document.getElementById("updatestd")
const table =document.getElementById("table")
const heading =document.getElementById("heading")

// let stdarr =[
//        {
//         fName:"Abhyaaa",
//         lName:"Sonawane",
//         Email:"abhyaa@gmail.com",
//         Contact:"1234567890",
//         id:"1"
//        }

// ]


// localStorage.setItem("stdarr", JSON.stringify(stdarr));




 let stdinfo = JSON.parse(localStorage.getItem("stdarr")) || []

function readstd(arr){

    if (stdinfo.length === 0) {

        heading.classList.add("d-none")
        
    }


    let result = ` `;
   
    arr.forEach((ele, i) => {

        result += `    <tr id=${ele.id}>

                                <td>${i + 1}</td>
                                <td>${ele.fName}</td>
                                <td>${ele.lName}</td>
                                <td>${ele.Email}</td>
                                <td>${ele.Contact}</td>
                                <td>
                                    <i onclick ="onedit(this)" class="fa-regular fa-pen-to-square justify-content-between fa-2x text-primary" role="button"></i>
                                </td>    
                                <td>
                                    <i onclick ="ondelete(this)" class="fa-solid fa-trash-arrow-up justify-content-between fa-2x text-danger remove" role="button"></i>
                                </td>



                            </tr>
`
        
    })

    table.innerHTML = result ;


}


readstd(stdinfo);


function oncreate(ele){
    ele.preventDefault()

    let stdobj = {

             fName:fName.value,
             lName:lName.value,
             Email:stdEmail.value,
             Contact:stdContact.value,
             id:Date.now().toString()
    }

    stdForm.reset()
    stdinfo.push(stdobj);


    localStorage.setItem("stdarr" , JSON.stringify(stdinfo))

    heading.classList.remove("d-none")

    let creTr =document.createElement("tr")
    creTr.id = stdobj.id
    creTr.innerHTML = `    
    
                                <td>${stdinfo.length}</td>
                                <td>${stdobj.fName}</td>
                                <td>${stdobj.lName}</td>
                                <td>${stdobj.Email}</td>
                                <td>${stdobj.Contact}</td>


                                  
                                <td>
                                    <i onclick ="onedit(this)" class="fa-regular fa-pen-to-square justify-content-between fa-2x text-primary" role="button"></i>
                                </td>    
                                <td>
                                    <i onclick ="ondelete(this)" class="fa-solid fa-trash-arrow-up justify-content-between fa-2x text-danger remove" role="button"></i>
                                </td>



                                
              `

        table.append(creTr)

    Swal.fire({
        title:`Student Added`,
        icon:`success`,
        timer:1000
    })

}



function onedit(ele){
    let Editid = ele.closest("tr").id
    
    let editodj = stdinfo.find(e => e.id === Editid)

    fName.value = editodj.fName
    lName.value = editodj.lName
    stdEmail.value = editodj.Email
    stdContact.value = editodj.Contact



    addStd.classList.add("d-none")
    updatestd.classList.remove("d-none")

    updatestd.setAttribute("data-edit-id", Editid)
    
    

    document.querySelectorAll('.remove').forEach(ele=>{  
              //  ele.disabled=true; this proprty runs only on button 
                ele.style.pointerEvents = "none"; 
                ele.style.opacity="0.5"
     })


    

}


function onupdate (){
    let Updateid = this.getAttribute("data-edit-id")

    let updateobj = {
        fName:fName.value,
        lName:lName.value,
        Email:stdEmail.value,
        Contact:stdContact.value,
        id : Updateid
    }

    let getupdateindix = stdinfo.findIndex(u => u.id === Updateid)

    stdinfo[getupdateindix] = updateobj

   let creupdateTr =document.getElementById(Updateid).children
   
    creupdateTr[1].innerHTML =updateobj.fName
    creupdateTr[2].innerHTML =updateobj.lName
    creupdateTr[3].innerHTML =updateobj.Email
    creupdateTr[4].innerHTML =updateobj.Contact

    updatestd.classList.add("d-none")
    addStd.classList.remove("d-none")

     stdForm.reset()
     
        document.querySelectorAll('.remove').forEach(ele=>{  
                // ele.disabled=false; this proprty runon only button 
               ele.style.pointerEvents = 'auto' ;
               ele.style.opacity = '1' ;
         


     })

     
    Swal.fire({
        title:`Student Update Successfully`,
        icon:`success`,
        timer:1000
    })

}

function ondelete(ele){
       let Deleteid = ele.closest("tr").id

       let getconfirm = confirm(`are you sure to delete this student id${Deleteid}`)

       if(getconfirm){
         
       let getindex = stdinfo.findIndex(d => d.id === Deleteid)
           stdinfo.splice(getindex, 1)


           localStorage.setItem("stdarr" , JSON.stringify(stdinfo));
             ele.closest("tr").remove()

        let allrow =document.querySelectorAll("#table tr td:first-child");


        allrow.forEach((e , i) => {
           e.innerText = i + 1
        })
        
       readstd(stdinfo)   

       

   }   

     Swal.fire({
        title:`Student Delete Successfully`,
        icon:`success`,
        timer:1000
    })



}

    

stdForm.addEventListener("submit" , oncreate)
updatestd.addEventListener("click", onupdate)
















