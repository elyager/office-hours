(function($) {
  var $laptopImage = $('#laptop-image');
  var $devices = $('#devices');
  var $checkinOverlay = $('#checkin-overlay');
  var $boardingPassHand = $('#boardingpass-hand');
  var $lookSlider = $('#look-slider');
  var $seatsSlider = $('#seats-slider');
  var $iPadSlider = $('#display-ipad');
  var $rewards = $('#rewards');

  var ipadOptions = {
    mode: 'fade',
    pager: false,
    controls: false,
    pause: 1500,
    auto: true,
    wrapperClass: 'ipad',
    onSlideBefore: function($slideElement, oldIndex, newIndex) {
      switch (newIndex) {
        case 0:
          $rewards.removeClass('elevate-gold').addClass('elevate-red');
          break;
        case 1:
          $rewards.removeClass('elevate-red').addClass('elevate-silver');
          break;
        case 2:
          $rewards.removeClass('elevate-silver').addClass('elevate-gold');
          break;
      }
    }
  };

  var seatsSliderlOptions = {
    mode: 'fade',
    pager: false,
    controls: false,
    pause: 1500,
    auto: true,
    wrapperClass: 'slide',
  };

  var lookSliderOptions = {
    mode: 'fade',
    pager: false,
    controls: false,
    pause: 1500,
    auto: true,
    wrapperClass: 'look-slide'
  };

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
          $laptopImage.removeClass('hidden').addClass('animated fadeIn');
        break;
      case 5:
          $devices.removeClass('hidden').addClass('animated bounceInLeft');
        break;
      case 7:
          $checkinOverlay.removeClass('hidden').addClass('animated fadeInUp');
        break;
      case 8:
          $boardingPassHand.removeClass('hidden').addClass('animated fadeInUp');
        break;
    }
  }

  function turnOffAnimations() {
    switch (index) {
      case 4:
          $laptopImage.removeClass('animated fadeIn').addClass('hidden');
        break;
      case 5:
          $devices.removeClass('animated  bounceInLeft').addClass('hidden');
          $seatsSlider.bxSlider(seatsSliderlOptions);
        break;
      case 7:
          $checkinOverlay.removeClass('animated fadeInUp').addClass('hidden');
        break;
      case 8:
          $boardingPassHand.removeClass('animated fadeInUp').addClass('hidden');
          $iPadSlider.bxSlider(ipadOptions);
        break;
      case 9:
          $lookSlider.bxSlider(lookSliderOptions);
        break;
    }
  }
})(jQuery);
