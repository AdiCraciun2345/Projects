const btnSignUp = document.getElementById('btn-signup');
            const btnLogin = document.getElementById('btn-login');
            const signUpContainer = document.getElementById('signUp-container');
            const loginContainer = document.getElementById('login-container');

            btnSignUp.addEventListener('click', () => {
                signUpContainer.style.display = 'block';
                loginContainer.style.display = 'none';
                btnSignUp.classList.add('active');
                btnLogin.classList.remove('active');
            });

            btnLogin.addEventListener('click', () => {
                loginContainer.style.display = 'block';
                signUpContainer.style.display = 'none';
                btnLogin.classList.add('active');
                btnSignUp.classList.remove('active');
            });