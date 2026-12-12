<?php
/**
 * Photo gallery: album tabs and the grid are built by main.js from the album list (see tg_album_data()).
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="section<?php echo esc_attr( tg_first_class( $args ) ); ?>" id="gallery">
	<div class="wrap">
		<?php tg_sec_title( 'gallery_title', 'gallery_intro', 'gallery-title' ); ?>
		<div class="tabs" role="tablist" aria-label="Photo albums"></div>
		<div class="album reveal" role="tabpanel">
			<p class="album-desc"></p>
			<div class="album-grid"></div>
			<div class="album-more"><button class="pill pill-outline" type="button" hidden>Show all photos</button></div>
		</div>
	</div>
</section>
