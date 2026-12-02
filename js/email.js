let mailRaw = prompt('შეიყვანეთ ელფოსტა');

let email = mailRaw.toLowerCase().trim();


let atindex = email.indexOf('@');

let login = email.slice(0, atindex)
console.log(login);
let domain = email.slice(atindex+1)


let isGmail = email.includes("gmail.com")

let hiddenmail = `${email[0]}***@${domain}`;

console.log(`მეილი: ${email}
სიგრძე: ${email.length}
სახელი: ${login}
დომეინი: ${domain}
Gmail-ია ${isGmail}
დამალული ${hiddenmail}`);

alert(` მადლობა! სიახლეებს გამოგიგზავნით მისამართზე ${hiddenmail}`);