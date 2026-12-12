<?php
/**
 * Green top area: services strip, envoy band and the hero (home) or page header (other pages).
 * $args['hero'] = 'home' | 'page' | 'none'.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$hero = isset( $args['hero'] ) ? $args['hero'] : 'page';
?>
<div class="top-stage">
<?php
if ( tg_mod( 'show_strip' ) ) :
	$items = tg_strip_items();
	if ( $items ) :
		?>
	<section class="svc-strip" aria-label="Our Services">
		<div class="wrap">
			<ul>
			<?php foreach ( $items as $it ) : ?>
				<li><a href="<?php echo esc_url( $it[2] ); ?>"><i><?php echo tg_icon( $it[1] ? $it[1] : 'check', '1.6' ); // phpcs:ignore ?></i><span><?php echo esc_html( $it[0] ); ?></span></a></li>
			<?php endforeach; ?>
			</ul>
		</div>
	</section>
		<?php
	endif;
endif;

if ( tg_mod( 'show_envoy' ) ) :
	$fl = tg_img( 'flag_left' );
	$fr = tg_img( 'flag_right' );
	?>
	<section class="envoy" aria-labelledby="envoy-name">
		<div class="wrap envoy-bar">
			<span class="envoy-staff"><?php if ( $fl ) : ?><img class="envoy-flag" src="<?php echo esc_url( $fl ); ?>" alt="<?php echo esc_attr( tg_mod( 'flag_left_alt' ) ); ?>" width="278" height="183"><?php endif; ?></span>
			<div class="envoy-center">
				<?php if ( tg_img( 'envoy_portrait' ) ) : ?>
				<div class="envoy-halo">
					<figure class="envoy-portrait"><img src="<?php echo esc_url( tg_img( 'envoy_portrait' ) ); ?>" alt="<?php echo esc_attr( wp_strip_all_tags( tg_mod( 'envoy_name' ) ) ); ?>" width="1298" height="1438" fetchpriority="high"></figure>
				</div>
				<?php endif; ?>
				<div class="envoy-id">
					<?php if ( tg_mod( 'envoy_kicker' ) ) : ?><p class="envoy-kicker"><?php tg_e( 'envoy_kicker' ); ?></p><?php endif; ?>
					<p class="envoy-flags" aria-hidden="true"><?php if ( $fl ) : ?><span class="envoy-pole"><img class="envoy-flag" src="<?php echo esc_url( $fl ); ?>" alt="" width="278" height="183"></span><?php endif; ?><?php if ( $fr ) : ?><span class="envoy-pole"><img class="envoy-flag" src="<?php echo esc_url( $fr ); ?>" alt="" width="278" height="183"></span><?php endif; ?></p>
					<p class="envoy-name" id="envoy-name"<?php echo tg_lang_attr( tg_mod( 'envoy_name' ) ); // phpcs:ignore ?>><?php echo esc_html( tg_mod( 'envoy_name' ) ); ?></p>
					<p class="envoy-title"<?php echo tg_lang_attr( tg_mod( 'envoy_title' ) ); // phpcs:ignore ?>><?php echo esc_html( tg_mod( 'envoy_title' ) ); ?></p>
				</div>
				<?php if ( tg_img( 'envoy_logo' ) ) : ?>
				<div class="envoy-logo"><img src="<?php echo esc_url( tg_img( 'envoy_logo' ) ); ?>" alt="Logo" width="160" height="158"></div>
				<?php endif; ?>
			</div>
			<span class="envoy-staff"><?php if ( $fr ) : ?><img class="envoy-flag" src="<?php echo esc_url( $fr ); ?>" alt="<?php echo esc_attr( tg_mod( 'flag_right_alt' ) ); ?>" width="278" height="183"><?php endif; ?></span>
		</div>
	</section>
	<?php
endif;

if ( 'home' === $hero ) {
	get_template_part( 'template-parts/hero' );
} elseif ( 'page' === $hero ) {
	get_template_part( 'template-parts/page-hero' );
}
?>
</div><!-- /.top-stage -->
