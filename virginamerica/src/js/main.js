(function(){

  $('#main-container').onepage_scroll({
     sectionContainer: 'section',
     easing: 'ease',
     animationTime: 800,
     pagination: false,
     updateURL: false,
     beforeMove: turnOffAnimations,
     afterMove: animate
  });

  $.get('../assets/swiffy/coverAnimation.html', function(data) {
    $('#animation-container').html(data);
  });

  $('.next path').on('click', function(){
    $('#main-container').moveDown();
  });

  function animate(index) {
    console.log('going into ' + index);
    switch (index) {
      case 4:
          $('#laptop-image').removeClass('hidden');
          $('#laptop-image').addClass('animated fadeIn');
        break;
      case 5:
          $('#devices').removeClass('hidden');
          $('#devices').addClass('animated bounceInLeft');
        break;
      case 7:
          $('#checkin-overlay').removeClass('hidden');
          $('#checkin-overlay').addClass('animated fadeInUp');
        break;
    }
  }

  function turnOffAnimations() {
    switch (index) {
      case 4:
          $('#laptop-image').removeClass('animated fadeIn');
          $('#laptop-image').addClass('hidden');
        break;
      case 5:
          $('#devices').removeClass('animated  bounceInLeft');
          $('#devices').addClass('hidden');
        break;
      case 7:
          $('#checkin-overlay').removeClass('animated fadeInUp');
          $('#checkin-overlay').addClass('hidden');
        break;
    }
  }
})();
