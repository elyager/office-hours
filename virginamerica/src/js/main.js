(function(){

  $('#main-container').onepage_scroll({
     sectionContainer: 'section',
     easing: 'ease',
     animationTime: 800,
     pagination: false,
     updateURL: false,
     afterMove: animations
  });

  $.get('../assets/swiffy/coverAnimation.html', function(data) {
    $('#animation-container').html(data);
  });

  $('.next path').on('click', function(){
    $('#main-container').moveDown();
  });

  function animations(index) {
    console.log(index);
    var laptopImage = $('#laptop-image');
    $(laptopImage).css({'opacity':'0'});

    switch (index) {
      case 4:
          $(laptopImage).animate({'opacity':'1'}, 500);
        break;
      case 6:
        imageGallery();
          // $('#slide-4').animate({'opacity':'1'}, 2000);
        break;
    }
  }

  function imageGallery(num) {
    var i = 1;
    $('#slide-' + num).addClass('animated fadeIn');
    $('#slide-' + num).one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
      // $(this).removeClass('animated fadeIn');
      if(i < 4) {
        imageGallery(++i);
      }
    });

    // var i = 0;
    // var length = $('.slide').length;
    // for(;length > 0; length--) {
    //   console.log($('#slide-' + length));
    //   // $('#slide-' + length).animate({'opacity':'0'}, 500);
    //
    // }
  }
})();
