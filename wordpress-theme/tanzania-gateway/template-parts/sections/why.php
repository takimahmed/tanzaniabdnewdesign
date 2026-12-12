<?php
/**
 * Why Africa: city slider.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$slides = array();
foreach ( tg_items( 'tg_slide' ) as $s ) {
	$id = get_post_thumbnail_id( $s );
	if ( $id ) {
		$src = wp_get_attachment_image_src( $id, 'full' );
		if ( $src ) {
			$slides[] = array( $src[0], tg_title( $s ), $src[1], $src[2] );
		}
	}
}
if ( ! $slides ) {
	foreach ( tg_default_slides() as $s ) {
		$slides[] = array( tg_asset( $s[0] ), $s[1], 1600, 1068 );
	}
}
$n = count( $slides );
?>
<section class="section why-sec<?php echo esc_attr( tg_first_class( $args ) ); ?>">
	<div class="wrap">
		<?php tg_sec_title( 'why_title', 'why_intro', 'why-title' ); ?>
		<div class="slider reveal" data-slider aria-roledescription="carousel" aria-label="African cities">
			<div class="slides">
				<?php foreach ( $slides as $i => $s ) : ?>
				<figure class="slide<?php echo 0 === $i ? ' is-active' : ''; ?>"><img src="<?php echo esc_url( $s[0] ); ?>" alt="<?php echo esc_attr( wp_strip_all_tags( $s[1] ) ); ?>" width="<?php echo (int) $s[2]; ?>" height="<?php echo (int) $s[3]; ?>"<?php echo $i ? ' loading="lazy"' : ''; ?>></figure>
				<?php endforeach; ?>
			</div>
			<div class="slider-ui">
				<span class="slider-count" aria-live="polite">01 / <?php echo esc_html( str_pad( (string) $n, 2, '0', STR_PAD_LEFT ) ); ?></span>
				<div class="slider-dots" role="tablist" aria-label="Choose slide"></div>
				<button class="round-btn prev" aria-label="Previous slide"><?php echo tg_icon( 'prev', '2' ); // phpcs:ignore ?></button>
				<button class="round-btn next" aria-label="Next slide"><?php echo tg_icon( 'next', '2' ); // phpcs:ignore ?></button>
			</div>
		</div>
	</div>
</section>
