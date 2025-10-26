$('.collapse').collapse();

$(document).ready(function () {
   $('#collapseOne').on('show.bs.collapse', function () {
      // When the collapse panel opens
      $(this).prev('#headingOne').find('.glyphicon-folder-close')
         .removeClass('glyphicon-folder-close')
         .addClass('glyphicon-folder-open folder-open-color');
   });

   $('#collapseOne').on('hide.bs.collapse', function () {
      // When the collapse panel closes
      $(this).prev('#headingOne').find('.glyphicon-folder-open')
         .removeClass('glyphicon-folder-open folder-open-color')
         .addClass('glyphicon-folder-close');
   });
});