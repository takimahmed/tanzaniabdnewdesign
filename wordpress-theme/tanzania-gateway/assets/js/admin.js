/* Album photo picker: add from the Media Library, drag to reorder, × to remove. */
jQuery(function ($) {
  var $list = $('.tg-photos');
  var $input = $('.tg-photos-input');
  if (!$list.length) return;

  function sync() {
    $input.val($list.children().map(function () { return $(this).data('id'); }).get().join(','));
  }

  $list.sortable({ update: sync });
  $list.on('click', '.tg-remove', function () { $(this).parent().remove(); sync(); });

  var frame;
  $('.tg-add-photos').on('click', function (e) {
    e.preventDefault();
    if (!frame) {
      frame = wp.media({ title: 'Add photos to this album', button: { text: 'Add to album' }, library: { type: 'image' }, multiple: 'add' });
      frame.on('select', function () {
        frame.state().get('selection').each(function (att) {
          var a = att.toJSON();
          if ($list.children('[data-id="' + a.id + '"]').length) return;
          var src = (a.sizes && a.sizes.thumbnail) ? a.sizes.thumbnail.url : a.url;
          $('<li>').attr('data-id', a.id)
            .append($('<img alt="">').attr('src', src))
            .append('<button type="button" class="tg-remove" aria-label="Remove">×</button>')
            .appendTo($list);
        });
        sync();
      });
    }
    frame.open();
  });
});
