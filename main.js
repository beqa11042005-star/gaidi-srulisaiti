   function checkEmail(){
        let email = document.querySelector('#emailField').value;
      if(!email.includes('@'))alert('@ ar weria')
      else if(!email.includes('.'))alert('. ar weria')
    else alert('xodzea yvelaferi!')
      }