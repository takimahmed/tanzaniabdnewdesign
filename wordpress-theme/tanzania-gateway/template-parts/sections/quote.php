<?php
/**
 * Quote with round photo.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
?>
<section class="section quote-sec<?php echo esc_attr( tg_first_class( $args ) ); ?>">
	<div class="wrap quote-grid">
		<div class="quote-photo reveal">
			<?php if ( tg_img( 'quote_photo' ) ) : ?><div class="ring"><div class="disc"><img src="<?php echo esc_url( tg_img( 'quote_photo' ) ); ?>" alt="<?php echo esc_attr( tg_mod( 'quote_name' ) ); ?>" width="650" height="720" loading="lazy"></div></div><?php endif; ?>
			<?php if ( tg_img( 'quote_flag' ) ) : ?><img class="quote-flag" src="<?php echo esc_url( tg_img( 'quote_flag' ) ); ?>" alt="" width="90" height="60" loading="lazy"><?php endif; ?>
		</div>
		<div class="quote-body reveal">
			<svg class="qmark" viewBox="0 0 48 36" fill="currentColor" aria-hidden="true"><path d="M0 36V22C0 9 7 1.5 19 0l2 5c-7 2-10 6-10.5 12H20v19zm27 0V22C27 9 34 1.5 46 0l2 5c-7 2-10 6-10.5 12H47v19z"/></svg>
			<blockquote<?php echo tg_lang_attr( tg_mod( 'quote_text' ) ); // phpcs:ignore ?>><?php tg_e( 'quote_text' ); ?></blockquote>
			<p class="q-name"<?php echo tg_lang_attr( tg_mod( 'quote_name' ) ); // phpcs:ignore ?>><?php echo esc_html( tg_mod( 'quote_name' ) ); ?></p>
			<p class="q-role"<?php echo tg_lang_attr( tg_mod( 'quote_role' ) ); // phpcs:ignore ?>><?php echo esc_html( tg_mod( 'quote_role' ) ); ?></p>
		</div>
	</div>
</section>
