        const logIn = document.getElementById('logInId');
        const signIn = document.getElementById('signInId');
        const logOut = document.getElementById('logOutId');

        const loginBar = document.getElementById('loginBarId');
        const signBar = document.getElementById('signBarId');

        const mainLogo = document.getElementById('mainLogoId');

        mainLogo.addEventListener('mouseenter', () => {
            mainLogo.classList.add('stillRolls');
        });
        mainLogo.addEventListener('animationend', () => {
            mainLogo.classList.remove('stillRolls');
        });

        //logInElem.style.display = 'none';
        //signInElem.style.display = 'none';

        loginBar.style.display = 'none';
        signBar.style.display = 'none';
        logOut.style.display = 'none';

        logIn.addEventListener('click', (e) => {
            logIn.style.display = 'none';
            signIn.style.display = 'none';

            loginBar.style.display = '';

            e.stopPropagation();
        });
        signIn.addEventListener('click', (e) => {
            logIn.style.display = 'none';
            signIn.style.display = 'none';

            signBar.style.display = '';

            e.stopPropagation();
        });

        const allHatElem = document.getElementById('allHat');

        allHatElem.addEventListener('click', () => {
            loginBar.style.display = 'none';
            signBar.style.display = 'none';

            logIn.style.display = '';
            signIn.style.display = '';
        });
        const stopElem = document.getElementsByClassName('stopClass');

        Array.from(stopElem).forEach((forEachElem) => {
            forEachElem.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        });

        const mainMenuBtn = document.getElementById('mainMenuBtnId');
        const leftShade = document.getElementById('leftShadeId');

        mainMenuBtn.addEventListener('click', () => {
            if (leftShade.style.display === 'grid') {
                leftShade.style.display = 'none';
            } else {
                leftShade.style.display = 'grid';
            }
        });
        window.addEventListener('click', (e) => {
            if (!mainMenuBtn.contains(e.target) && !leftShade.contains(e.target)) {
                leftShade.style.display = 'none';
            }
        });

        const htmlText = document.getElementById('htmlTextId');
        const htmlBtn = document.getElementById('htmlBtnId');

        const cssText = document.getElementById('cssTextId');
        const cssBtn = document.getElementById('cssBtnId')

        const JavaScriptText = document.getElementById('JavaScriptTextId');
        const JavaScriptBtn = document.getElementById('JavaScriptBtnId');

        htmlBtn.addEventListener('click', () => {
            htmlText.style.display = 'flex';
            htmlBtn.style.border = '1px solid white';

            cssText.style.display = '';
            cssBtn.style.border = '';

            JavaScriptText.style.display = '';
            JavaScriptBtn.style.border = '';
        });
        cssBtn.addEventListener('click', () => {
            cssText.style.display = 'flex';
            cssBtn.style.border = '1px solid white';

            htmlText.style.display = '';
            htmlBtn.style.border = '';

            JavaScriptText.style.display = '';
            JavaScriptBtn.style.border = '';
        });
        JavaScriptBtn.addEventListener('click', () => {
            JavaScriptText.style.display = 'flex';
            JavaScriptBtn.style.border = '1px solid white';

            cssText.style.display = '';
            cssBtn.style.border = '';

            htmlText.style.display = '';
            htmlBtn.style.border = '';
        });