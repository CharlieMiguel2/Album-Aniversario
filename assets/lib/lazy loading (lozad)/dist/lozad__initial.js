const observer = lozad('.lozad', {
  loaded: function(el) {

    console.log(el, 'cargado');
  }
});
observer.observe();
