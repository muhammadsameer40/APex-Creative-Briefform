const fs = require('fs');
fetch('https://apexcreativedesigns.com/brief/logo/')
  .then(r => r.text())
  .then(html => {
    fs.writeFileSync('output.html', html);
    console.log('done');
  });
