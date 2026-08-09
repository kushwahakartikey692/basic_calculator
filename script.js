function fact(){
    let a = Number(document.getElementById('num1').value);
      let fac = 1;
      for(let i = a; i>0; i--){
        fac *= i;
      }

      document.getElementById('result').innerText = fac;     
    
}

function square(){
    let a = Number(document.getElementById('num1').value);
    let result = a*a;
    document.getElementById('result').innerText = result;
}

function cube(){
    let a = Number(document.getElementById('num1').value);
    let result = a*a*a;
    document.getElementById('result').innerText = result;
}


function light(){
    let a = document.getElementById('themeid');

    if(a.getAttribute('href') == 'style1.css'){
        a.setAttribute('href' , 'style.css');
        document.getElementById('mode').innerText = 'Dark';
    }
    else{
        a.setAttribute('href', 'style1.css');
         document.getElementById('mode').innerText = 'Light';
    }
}