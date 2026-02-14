let lan = document.getElementsByClassName("language")[0]
let inpName = document.getElementById("lnamee")
let inpPass = document.getElementById("password")
let btn = document.getElementsByClassName("btn")[0]

const languages =["Az", "En", "Rus", "Tr"]

function options (){
    let div = document.createElement("div")
    // let label = lan.querySelector("label")

    div.className="lanDiv"
    
    
    
    
    for( let i=0; i<languages.length; i++){
        let span = document.createElement("span")
        span.textContent =languages[i]
        span.dataset.value = languages[i].toLowerCase()
        span.className=`${languages[i]} lans`
        div.appendChild(span)
    }
    
    // option.innerText ="do something"
    lan.appendChild(div)


    lanPreference(div)


}

const lanPreference =(lanDiv)=>{
    let  currentLan = localStorage.getItem("lan") || "En"
    let items = lanDiv.querySelectorAll("span")
    

    items.forEach(item=>{
        item.addEventListener("click", (e)=>{
            currentLan =e.target.dataset.value
           localStorage.setItem("lan", currentLan)

        })
    })

}
options()

let checker = document.getElementById("control")
// let label = document.querySelector('label[for="control"]')

// window.addEventListener("click", (e)=>{
//      if (label.contains(e.target)) {
//         checker.checked = !checker.checked
//         return
//     }

//     // click inside dropdown → do nothing
//     if (dropdown && dropdown.contains(e.target)) return

//     // click anywhere else → close
//     checker.checked = false
// })


// If the language options is clocked and it shows the optops*
// and then language options can be change based on the prefered language
// I'll creata a lanugage object, when it changes the laguage it adds the language on top the language logo


const userData = [
  { name: "Murad", email: "muradmy-azmp203@code.edu.az", password: "1234567aaa" },
  { name: "Aysel", email: "aysel123@gmail.com", password: "abcdef" },
  { name: "Elvin", email: "elvin456@gmail.com", password: "pass123" },
  { name: "Leyla", email: "leyla789@gmail.com", password: "qwerty" },
  { name: "Nicat", email: "nicat321@gmail.com", password: "123abc" },
  { name: "Sevda", email: "sevda987@gmail.com", password: "sevda456" },
  { name: "Rashad", email: "rashad654@gmail.com", password: "rashad1" },
  { name: "Gunel", email: "gunel852@gmail.com", password: "gunelpass" },
  { name: "Tural", email: "tural741@gmail.com", password: "tural123" },
  { name: "Amina", email: "amina963@gmail.com", password: "amina789" },
  { name: "Farid", email: "farid159@gmail.com", password: "farid000" }
]



// Adding the button to log in logic that the user is adding their email or name and then password
// For that reason I have to add fake data set json format to check and then return the data succesful in an alert box that registered and resigned.
// FIrst checking the input field if it is email then the code is gonna review it from the alignments of the gmails or otherwise check with the name based search in the data, then if there can't be multiple same user names.


const myfuntion = (e)=>{
e.preventDefault()
        let name = document.forms["register"]["fname"].value.toLowerCase()
    let pass = document.forms["register"]["fpassword"].value

    if(!name || !pass){
        alert("Please fill the gaps")
        return
    }

    const user = userData.find(item=>{
        return (item.name.toLocaleLowerCase()==name || item.email == name ) && item.password ==pass
    })

    
        if(user){
            alert(`User is registered succesfully: ${user.name}`)
        }else{
            alert("wrong password or username")
        }


}

btn.addEventListener("click",   myfuntion)


// After the registeration based on the email/name and password, then I'll handle the language now of the registration pannel:
// Using local storage to store the lan guage and then change the language until the user themselves change it by themselves.
// I am gonna get the data from the local created inside the laguage options and then get the required language.
// First creating a function that accepts two or one paramenter that gets the main div of the lan guage options.
// Then I add in a function closure the language that the recents one ---?
// In the div of the language I add event listener for the each element of the main div of the language options and then getting their values,
// then adding it to the localstorage as a language chosen option, then it reloads the webpage language of the elements;
// (main thing is how can I change all the language of the elements from the language option changing?)


const translations = {
  en: {
    username: "User Name/Mail",
    username_ph: "Add your mail or name",
    password: "Password",
    password_ph: "Your password",
    login: "LogIn"
  },
  az: {
    username: "İstifadəçi adı / Mail",
    username_ph: "Mailinizi və ya adınızı daxil edin",
    password: "Şifrə",
    password_ph: "Şifrənizi daxil edin",
    login: "Daxil ol"
  },
  tr: {
    username: "Kullanıcı Adı / Mail",
    username_ph: "Mailinizi veya adınızı girin",
    password: "Şifre",
    password_ph: "Şifrenizi girin",
    login: "Giriş"
  },
  rus: {
    username: "Имя пользователя / Email",
    username_ph: "Введите почту или имя",
    password: "Пароль",
    password_ph: "Введите пароль",
    login: "Войти"
  }
}


function changeLanguage(lan) {
    const element = document.querySelectorAll("[data-i18n], [data-i18n-placeholder]")

    element.forEach(el=>{
        if (el.dataset.i18n) {
            const key = el.dataset.i18n
            el.textContent = translations[lan][key]
        }

        if (el.dataset.i18nPlaceholder) {
            const key = el.dataset.i18nPlaceholder
            el.placeholder = translations[lan][key]
        }
    })
}


document.querySelectorAll(" .lanDiv span").forEach(options=>{
    options.addEventListener("click", ()=>{
        changeLanguage(options.dataset.value)
        checker.checked = false
    })
})


const savedLang = localStorage.getItem("lan") || "en"

changeLanguage(savedLang)