

let user = prompt('User: ','')
if (user=='Admin') {
    let contra = prompt('Escribe la contra:', '')
    (contra == "The Master")? alert("Bienvenido"):
    (contra == ' '|| contra == null)? alert('Cancelado'):
    alert("Contra incorrecta");

}else if(user == ' '|| user === null){
    alert("Cancelado");
}else{
    alert("No te conozco")
}
