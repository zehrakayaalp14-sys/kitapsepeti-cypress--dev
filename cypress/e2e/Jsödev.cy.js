import Login from '../pages/Login';
import HomePage from '../pages/HomePage';

describe('Login Testi', () => {

    it('TC02 login butonun doğrulanması', () => {

        Login.visitLoginPage();

        Login.login('zehrakayaalp14@gmail.com', 'ZeH35Ba?');

        HomePage.logout();

    });

});