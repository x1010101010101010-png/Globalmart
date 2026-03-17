Pi.init({ version: "2.0" });

function login(){
  Pi.authenticate(['username'], function(auth){
    alert("Welcome " + auth.user.username);
  });
}

function buy(p,a){
  alert("Buying " + p + " for " + a + " Pi");
}