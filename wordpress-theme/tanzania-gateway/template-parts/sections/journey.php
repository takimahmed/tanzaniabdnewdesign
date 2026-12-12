<?php
/**
 * Where the journey began.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$facts = tg_lines( tg_mod( 'journey_facts' ) );
?>
<section class="section began-sec<?php echo esc_attr( tg_first_class( $args ) ); ?>" id="journey" aria-labelledby="began-title">
	<div class="wrap began-grid">
		<?php if ( tg_img( 'journey_img' ) ) : ?>
		<figure class="began-figure reveal">
			<img src="<?php echo esc_url( tg_img( 'journey_img' ) ); ?>" alt="<?php echo esc_attr( tg_mod( 'journey_img_alt' ) ); ?>" width="1262" height="1357" loading="lazy">
		</figure>
		<?php endif; ?>
		<div class="began-copy reveal">
			<?php if ( tg_mod( 'journey_kicker' ) ) : ?><span class="un-kicker"><?php echo esc_html( tg_mod( 'journey_kicker' ) ); ?></span><?php endif; ?>
			<h2 id="began-title"<?php tg_i18n_attr( 'journey_title', 'journey-title' ); ?>><?php tg_e( 'journey_title' ); ?></h2>
			<?php if ( tg_mod( 'journey_lead' ) ) : ?><p class="began-lead"<?php echo tg_lang_attr( tg_mod( 'journey_lead' ) ); // phpcs:ignore ?>><?php tg_e( 'journey_lead' ); ?></p><?php endif; ?>
			<?php echo tg_paragraphs( tg_mod( 'journey_text' ) ); // phpcs:ignore ?>
			<?php if ( $facts ) : ?>
			<ul class="began-facts">
				<?php
				foreach ( $facts as $f ) {
					$p = array_pad( array_map( 'trim', explode( '|', $f, 2 ) ), 2, '' );
					echo '<li><b>' . esc_html( $p[0] ) . '</b><span>' . esc_html( $p[1] ) . '</span></li>';
				}
				?>
			</ul>
			<?php endif; ?>
		</div>
	</div>
</section>
