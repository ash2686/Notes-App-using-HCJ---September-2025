let addNotesButton = document.getElementById("notes");
let saveNoteButton = document.getElementById("save-note");
let newNoteTitle =  document.getElementById("note-title");
let newNoteBody = document.getElementById("note-body");
let listOfNotes = document.getElementsByClassName("list-notes")[0];
let sortNotes = document.getElementById("sort-notes");
let notes = JSON.parse(localStorage.getItem("notesKey")) || [];
let noNotes = document.getElementById("no-of-notes");
let noteEntries = document.getElementsByClassName("note-entry");
let deleteNote = document.getElementById("delete-note");
let updateButton = document.getElementById("update-note")
let newTitle="",newBody=""; 
let counter =0;
let searchString = "";
let dNotes = [];
let dNotesI = 0, charCount= 0;
let selectedNoteDiv = null;
let selectedIndex;
let updatedTitle='',updatedBody ='';
let editNote = false; 
let tempNote = null;
let noteTag =1;

updateButton.disabled = true;
let GenUid = () =>{
    let timeStamp = Date.now().toString().substring(0,4);
    let randomKey = Math.random().toString(36).substring(2,6);
    return `${timeStamp}-${randomKey}`;
}

function loadPage(){
    window.onload = ()=>{
        listOfNotes.innerHTML = "";
        notes.forEach(note => renderNotes(note));
        newSort();
        counter = notes.length;
    }
}

const timeStamp = ()=>{
    let now = new Date();
    return {
        numeric: now.getTime(), // machine-readable
        display: now.toLocaleString() // human-readable
    };
}
let searchNote = document.getElementById("search-notes");


newNoteTitle.addEventListener("change",(e)=>{
        newTitle = e.target.value;
    });

newNoteBody.addEventListener("change",(e)=>{
        newBody = e.target.value;
    })

function addNote(){
    newNoteTitle.focus();   
    newNoteTitle.value = "";
    newNoteBody.value ="";
    editNote = false;
    selectedIndex = undefined;
    updateButton.disabled = true;
}

function saveNote(){
    let stamp = timeStamp();
    let newTitle = newNoteTitle.value.trim();
    let newBody = newNoteBody.value.trim();
    let aNote = {title: newTitle,body:newBody,noteStamp: stamp.display, sortStamp: stamp.numeric, updateStamp: "No updates yet!",no:noteTag}
    
    if(!aNote.title || !aNote.body){
        if(confirm("Either Title or Note is empty, please enter a valid note")){
            if(!aNote.title){
                newNoteTitle.focus();
                newNoteBody.value = aNote.body;
            }else{
                newNoteBody.focus();
                newNoteTitle.value = aNote.title;
            }
            
        }
        return;
    }
    
    // notes.push(aNote);
    // localStorage.setItem("notesKey",JSON.stringify(notes));

   
    if(aNote.title && aNote.body){
        console.log("Both title and body are valid!");
        notes.push(aNote);
        localStorage.setItem("notesKey",JSON.stringify(notes));
        noteTag++;
        // renderNotes(aNote);
        newSort();               
    }

    newNoteTitle.value = "";
    newNoteBody.value = ""; 
   
}

// document.addEventListener("keydown",(e)=>{
//     console.log("key pressed");
//     console.log(e.key);

//     if(e.key === "Enter"){
//         if(newNoteBody.innerHTML !== "" && newNoteTitle.innerHTML !== " "){
//         saveNote();
//         }
//     }
// })


     newNoteTitle.addEventListener("input",(e)=>{
            if(editNote && selectedIndex !== undefined){
            if(!tempNote){
                tempNote = {...notes[selectedIndex]};
            }
            tempNote.title = e.target.value;
            // updatedTitle = e.target.value;
            // updatedBody = notes[selectedIndex].body;
            }
            // console.log(updatedTitle);

            // if(notes[selectedIndex].title !== updatedTitle || notes[selectedIndex].body!==updatedBody){
            //     updateButton.disabled = false;
                
            //     updateButton.onclick=()=>{noteUpdate(notes[selectedIndex],updatedTitle,updatedBody)};
            // }

            checkNote();
        });

        newNoteBody.addEventListener("input",(e)=>{
            if(editNote && selectedIndex !== undefined){
            
            if(!tempNote){
                tempNote = {...notes[selectedIndex]};
            }
            tempNote.body = e.target.value;
            // updatedBody = e.target.value;
            // updatedTitle = notes[selectedIndex].title;
            }

        //    if(notes[selectedIndex].title !== updatedTitle || notes[selectedIndex].body!==updatedBody){
        //     updateButton.disabled = false;
        //     updateButton.onclick=()=>{noteUpdate(notes[selectedIndex],updatedTitle,updatedBody)};
        // }

        checkNote();
        });

        function checkNote(){
              if (!tempNote || selectedIndex === undefined) return;

        let original = notes[selectedIndex];


            if (tempNote.title !== original.title || tempNote.body !== original.body) {
                updateButton.disabled = false;
                updateButton.onclick = () => {
                    noteUpdate(notes[selectedIndex], tempNote.title, tempNote.body);
                    tempNote = null; // reset after update
                };
            }

        }


function renderNotes(note,index){
    let newDiv = document.createElement("div");

    // console.log("Index is - ",note.no);
   
    newDiv.classList.add("note-entry");


    let newH = document.createElement("h4");  
    let noteT = document.createElement("span");
    noteT.classList.add("nt");
    newH.appendChild(noteT);
    noteT.textContent = "Title : ";
    newH.appendChild(document.createTextNode(note.title)); 

    // let noteNumber = document.createElement("span");
    // newH.appendChild(noteNumber);
    // noteNumber.classList.add("note-number");
    // noteNumber.textContent = index+1;

    newDiv.appendChild(newH);

    let newP = document.createElement("p");
    let noteP = document.createElement("span");
    noteP.classList.add("np");
    newP.appendChild(noteP);
    noteP.textContent = "Note : ";
    newP.appendChild(document.createTextNode(note.body));   

    newDiv.appendChild(newP);

    let noteStamp = document.createElement("p");
    noteStamp.classList.add("time-stamp");
    noteStamp.textContent = "Created - " + note.noteStamp;

    let updateNote = document.createElement("p");
    updateNote.classList.add("time-stamp");
    updateNote.textContent = note.updateStamp
    ? "Updated - " + note.updateStamp
    : "No updates yet!";
    
    newDiv.appendChild(noteStamp);
    newDiv.appendChild(updateNote);
    // console.log("Update Stamp : ", note.updateStamp)

    listOfNotes.appendChild(newDiv);

    noNotes.innerHTML = "(Number of NOTES - " + (notes.length) + ")";

    newDiv.addEventListener("click", (e) => {
        // selectedIndex = undefined;

         e.stopPropagation();
        if(selectedNoteDiv) {            
            selectedNoteDiv.classList.remove("selected");
        }
        selectedNoteDiv = newDiv;
        newDiv.classList.add("selected");

        newNoteTitle.value = note.title;
        newNoteBody.value = note.body;

        let aStr = e.currentTarget.children[0].textContent.slice(8);
        let bStr = e.currentTarget.children[1].textContent.slice(7);
      
         for(let i = 0; i < notes.length; i++){
                if(notes[i].title===aStr && notes[i].body===bStr){
                    selectedIndex = i;
                    editNote = true;
                }
        }

        deleteNote.onclick = () => {
           if(confirm("Are you sure you want to delete this note?")) {
        noteDeletion(notes.indexOf(note));
        selectedNoteDiv = null;
        newNoteTitle.value = "";
        newNoteBody.value = "";
    }
        };
    });
}

function clearArea(){
   newNoteTitle.value ="";
   newNoteBody.value = "";
   newNoteTitle.setAttribute("placeholder",'Untitiled')
   newNoteBody.setAttribute("placeholder","Enter your note here...")
   newNoteTitle.focus();
}

searchNote.addEventListener("input",(e)=>{
    // let pressedKey = e.data;
    // let isAlphanumeric = /^[a-zA-Z0-9]$/.test(pressedKey||"");
    // console.log(isAlphanumeric);

    
   searchNotes(searchNote.value);

});



function searchNotes(SS){
   searchString= SS.toLowerCase(); 
     listOfNotes.innerHTML ="";
     dNotes = [];
     dNotesI = 0;

    //  console.log(searchString);
   
    let allNotes = notes.slice();

    // for(let k =0; k< searchNotes.length;k++){
    //     let stringOne = searchNotes[k].title.substring(0,searchString.length).toLowerCase();
    //     let stringTwo = searchString.substring(0,searchString.length).toLowerCase(); 
    //         if(stringOne === stringTwo){
    //             dNotes[dNotesI] = searchNotes[k];
    //             dNotesI++;
    //     }
    // }

    for(let k=0; k<allNotes.length; k++){
        let stringTitle = allNotes[k].title.toLowerCase();
        // console.log(stringTitle);
        // console.log(searchString)    
        if(stringTitle.includes(searchString)){

            dNotes[dNotesI] = allNotes[k];
            dNotesI++;
        }
    }
     listOfNotes.style.justifyContent = "flex-start";
        if(dNotes.length>0){    
            for (let j =0;j<dNotes.length;j++){
                renderNotes(dNotes[j]);
            }
        }
}


sortNotes.addEventListener("change",(e)=>{
    let selectedOption = e.target.value;
    // console.log(selectedOption);

    switch(selectedOption){
        case "newest":
            newSort();
            break;
        
        case "oldest":
            oldSort();
            break;

        case "az":
            azSort();
            break;

        case "updated":
            updatedSort();
            break;
        
        default:
            console.log("Invalid selection!");
    }
})

function newSort(){
    listOfNotes.innerHTML = "";
    let nSort = notes.slice();
    // nSort.forEach(NT=>console.log(new Date(NT.sortStamp)))
    nSort.sort((a,b)=>(b.sortStamp - a.sortStamp));
    nSort.forEach((note,index) => renderNotes(note,index));
}

function oldSort(){
    listOfNotes.innerHTML = "";
    let oSort = notes.slice();
    oSort.sort((a,b)=>(a.sortStamp - b.noteStamp));
    oSort.forEach((note,index) => renderNotes(note,index));
}

function updatedSort(){
    listOfNotes.innerHTML = "";
    let uSort = notes.slice();
    uSort.sort((a,b)=>(b.updateStamp - a.updateStamp));
    uSort.forEach((note,index)=>renderNotes(note,index));

}

function azSort(){
     listOfNotes.innerHTML = "";
    let aSort = notes.slice();

    aSort.sort((a, b) => a.title.localeCompare(b.title));

      aSort.forEach((note,index) => renderNotes(note,index));

}

function noteDeletion(noteIndex){
let removedNote = notes.splice(noteIndex,1);
// console.log("removed note is " + removedNote.title);

  listOfNotes.innerHTML = "";

  // save back to storage
  localStorage.setItem("notesKey", JSON.stringify(notes));

  // re-render all notes
  notes.forEach((note,index) => renderNotes(note,index));
  newSort();
}

loadPage();

// click anywhere outside notes clears selection
document.addEventListener("click", () => {
    if (selectedNoteDiv) {
        selectedNoteDiv.classList.remove("selected");
        selectedNoteDiv = null;
        // newNoteTitle.value = "";
        // newNoteBody.value = "";
    }
});

function exportNotes(){
        // convert notes array to JSON string
    const dataStr = JSON.stringify(notes, null, 5); // pretty-printed JSON

    // create a Blob (file-like object)
    const blob = new Blob([dataStr], { type: "application/json" });

    // create a temporary download link
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "notes.txt"; // file name
    a.click();

    // cleanup
    URL.revokeObjectURL(url);
}

function noteUpdate(note,ut,ub){
    if(confirm("Are you sure you want to update this note?")) {
     note.title = ut;
     note.body = ub;
     note.updateStamp = new Date().toLocaleString();
     localStorage.setItem("notesKey",JSON.stringify(notes));
     newSort(notes);
    }

    addNote();

}
     
