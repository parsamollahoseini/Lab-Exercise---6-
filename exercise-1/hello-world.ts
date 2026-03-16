const showHello = (divName: string, firstName: string, lastName: string) => {
    const element = document.getElementById(divName);
    element.innerText = `Hello ${firstName} ${lastName}`;
}

showHello('greeting', 'John', 'Doe');
