<script>
window.onload = function() {

  const fondo = document.querySelector('.fondo');

  for (let i = 0; i < 25; i++) {

    let span = document.createElement('span');

    // posición horizontal
    span.style.left = Math.random() * 100 + "%";

    // tamaño tipo iphone
    let size = 20 + Math.random() * 20;
    span.style.width = size + "px";
    span.style.height = (size * 1.8) + "px";

    // velocidad distinta
    span.style.animationDuration = (8 + Math.random() * 10) + "s";

    // delay para que no salgan juntos
    span.style.animationDelay = Math.random() * 5 + "s";

    fondo.appendChild(span);
  }

}
</script>
