import bcrypt from 'bcryptjs';

const salt = bcrypt.genSaltSync(10);
const hash = bcrypt.hashSync("admin123", salt);
// PHP uses $2y$ prefix for bcrypt, bcryptjs uses $2a$. They are compatible, but let's replace $2a$ with $2y$ just to be safe for PHP's strictness, although modern PHP handles $2a$ fine. 
// Actually, let's just output the hash.
console.log(hash.replace('$2a$', '$2y$'));
