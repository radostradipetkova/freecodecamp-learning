function maskEmail(email) {
  const atIndex = email.indexOf("@");
  const username = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  const maskedUsername =
    username[0] +
    "*".repeat(Math.max(0, username.length - 2)) +
    username.slice(-1);

  return maskedUsername + domain;
}

const email = "apple.pie@example.com";
console.log(maskEmail(email));
