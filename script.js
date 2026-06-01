document.addEventListener('DOMContentLoaded', function() {
    
    const loginForm = document.getElementById('loginForm')
    const emailInput = document.getElementById('email')
    const PasswordInput = document.getElementById('password')
    const confirmPasswordInput = document.getElementById('confirmPassword')
    const emailError = document.getElementById('emailError')
    const passwordError = document.getElementById('passwordError')
    const confirmPasswordError = document.getElementById('confirmPasswordError')
    const showHideButton = document.getElementById('show-hide')

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        validateForm()
    })

    emailInput.addEventListener('blur', function() {
        validateEmail()
    })

    emailInput.addEventListener('input', function() {
        clearError(emailError)   
    })

    PasswordInput.addEventListener('input', function() {
        clearError(passwordError)   
    })

    confirmPasswordInput.addEventListener('input', function() {
        clearError(confirmPasswordError)   
    })

    showHideButton.addEventListener('click', function() {
        if(PasswordInput.type == 'password'){
            PasswordInput.type = 'text'
            confirmPasswordInput.type = 'text'
        }else{
            PasswordInput.type = 'password'
            confirmPasswordInput.type = 'password' 
        }
    })

    function validateForm(){
        const isValidEmail = validateEmail()
        const isValidPassword = validatePassword()
        const passwordMatch = validatePasswordMatch()

        if(isValidEmail && isValidPassword && passwordMatch){
            saveToLocalStorage()
            alert('¡Has ingresado con exito!')
        }
    }

    function validateEmail(){
        const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
        const emailValue = emailInput.value.trim() // el trim elimina espacios vacios al comienzo y final de la input
        
        
        if(!emailRegex.test(emailValue)){
            showError(emailError, 'Ingresa un Email valido')
            return false
        }

        return true
    }

    function validatePassword(){
        const passwordValue = PasswordInput.value.trim()

        if(passwordValue.length < 6){
            showError(passwordError, 'Ingresa una contraseña de al menos 6 caracteres')
            return false;
        }
    return true
    }

    function validatePasswordMatch(){
    const passwordValue = PasswordInput.value.trim();
    const confirmPasswordValue = confirmPasswordInput.value.trim();

    // Si está vacío o no coincide, tiramos el error
    if(confirmPasswordValue === "" || passwordValue !== confirmPasswordValue){
        showError(confirmPasswordError, 'Las contraseñas no coinciden');
        return false;
    }
    return true;
}

    function showError (errorElement, message){
        errorElement.innerHTML = message;
        errorElement.style.display = 'block'; 
    }
    
    function clearError (errorElement){
        errorElement.innerHTML = '';
        errorElement.style.display = 'none'; 
    }

    function saveToLocalStorage (){
        const emailValue = emailInput.value.trim();
        localStorage.setItem('email', emailValue)
        const body = bodyBuilderJSON()
        console.log(body)
    }

    function bodyBuilderJSON(){
        return {
            "email": emailInput.value,
            "password": PasswordInput.value
        }
    }

})