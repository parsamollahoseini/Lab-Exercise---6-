var showHello = function (divName, firstName, lastName) {
    var element = document.getElementById(divName);
    element.innerText = "Hello ".concat(firstName, " ").concat(lastName);
};
showHello('greeting', 'John', 'Doe');
