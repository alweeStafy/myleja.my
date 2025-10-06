
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
  import { getFirestore , collection , getDocs , addDoc , deleteDoc , doc} from "https://www.gstatic.com/firebasejs/12.3.0/firebase-firestore.js";

  
  const firebaseConfig = {
    apiKey: "AIzaSyA2pFGDVYMHKQJHsxpCpAMXCHaRgnkRzec",
    authDomain: "myleja-4d4f5.firebaseapp.com",
    projectId: "myleja-4d4f5",
    storageBucket: "myleja-4d4f5.firebasestorage.app",
    messagingSenderId: "317751663291",
    appId: "1:317751663291:web:6d32f33310709abc9aa79e",
    measurementId: "G-BGLP768EPN"
  };

  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app)
  const table = document.getElementById("table")
  const form = document.getElementById("addForm")

  async function getEmployees(db) {
    const empCol = collection  (db,'employees')
    const empSnapshot = await getDocs(empCol)
    return empSnapshot   
  }

  function showData(employee){

        // console.log(employee.data().name);
        // console.log(employee.data().age);
        const row = table.insertRow(-1)
        const nameCol = row.insertCell(0)        
        const phoneCol = row.insertCell(1)
        const emailCol = row.insertCell(2)
        const bnameCol = row.insertCell(3)
        const messageCol = row.insertCell(4)
        const delCol = row.insertCell(5)
        nameCol.innerHTML = employee.data().name        
        phoneCol.innerHTML = employee.data().phone
        emailCol.innerHTML = employee.data().email
        bnameCol.innerHTML = employee.data().bname
        messageCol.innerHTML = employee.data().message

        let btn = document.createElement('button')
        btn.textContent="Delete"
        btn.setAttribute('class','btn btn-danger')
        btn.setAttribute('data-id',employee.id)
        delCol.appendChild(btn)
        btn.addEventListener('click',(e)=>{
          let id = e.target.getAttribute('data-id');
          deleteDoc(doc(db,'employees',id))
        })
  }

  const data = await getEmployees(db)
  data.forEach(employee=>{
        showData(employee)
  })

  form.addEventListener('submit',(e)=>{
      e.preventDefault()
      addDoc(collection(db,'employees'),{
        name:form.name.value,        
        phone:form.phone.value,
        email:form.email.value,
        bname:form.bname.value,
        message:form.message.value
      })
      form.name.value=""      
      form.phone.value=""
      form.email.value=""
      form.bname.value=""
      form.message.value=""
      alert("Your message have been sent. Thank you!")
      
      // console.log(form.name.value)
      // console.log(form.age.value)
      // console.log(form.phone.value)
      // console.log(form.email.value)
      // console.log(form.bname.value)
      // console.log(form.message.value)
  })
