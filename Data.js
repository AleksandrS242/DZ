const user1 = {
    name: 'Vasia',
    birthday: '1986/01/01'
};

function isBirthday(user){
    const birthdayDate = new Date(user.birthday);
    const now = new Date();
    if ((now.getFullYear() - birthdayDate.getFullYear()) >= 14) {
        return true;
    }
    if ((now.getFullYear() - birthdayDate.getFullYear()) < 14) {
        return false;
    }
}
console.log(isBirthday(user1));