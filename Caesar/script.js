function encryptCaesar() {
  const text = document.getElementById("inputText").value;
  const shift = parseInt(document.getElementById("shift").value);
  let result = "";

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c.match(/[a-z]/i)) {
      const code = text.charCodeAt(i);
      let shiftedCode;

      // A-Z
      if (code >= 65 && code <= 90) {
        shiftedCode = ((code - 65 + shift) % 26) + 65;
      }
      // a-z
      else if (code >= 97 && code <= 122) {
        shiftedCode = ((code - 97 + shift) % 26) + 97;
      }

      result += String.fromCharCode(shiftedCode);
    } else {
      result += c; // giữ nguyên ký tự không phải chữ cái
    }
  }

  document.getElementById("result").innerText = result;
}

function decryptCaesar() {
  const text = document.getElementById("inputText").value;
  const shift = parseInt(document.getElementById("shift").value);
  let result = "";

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c.match(/[a-z]/i)) {
      const code = text.charCodeAt(i);
      let shiftedCode;

      // A-Z
      if (code >= 65 && code <= 90) {
        shiftedCode = ((code - 65 - shift + 26) % 26) + 65;
      }
      // a-z
      else if (code >= 97 && code <= 122) {
        shiftedCode = ((code - 97 - shift + 26) % 26) + 97;
      }

      result += String.fromCharCode(shiftedCode);
    } else {
      result += c;
    }
  }

  document.getElementById("result").innerText = result;
}
