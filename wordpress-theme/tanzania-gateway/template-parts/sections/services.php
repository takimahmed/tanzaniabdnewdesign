<?php
/**
 * Our services (big cards) + consultancy (small cards).
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;

if ( ! function_exists( 'tg_print_card' ) ) {
	/** One service card. */
	function tg_print_card( $c, $small ) {
		echo '<article class="card' . ( $small ? ' card-sm' : '' ) . '">';
		if ( $c[3] ) {
			echo '<span class="ic ic-img"><img src="' . esc_url( $c[3] ) . '" alt="" loading="lazy"></span>';
		} else {
			echo '<span class="ic">' . tg_icon( $c[2] ? $c[2] : 'check' ) . '</span>'; // phpcs:ignore
		}
		echo '<h3>';
		echo $c[4] ? '<a href="' . esc_url( $c[4] ) . '">' . esc_html( $c[0] ) . '</a>' : esc_html( $c[0] );
		echo '</h3>';
		echo wp_kses_post( $c[1] );
		echo '</article>';
	}
}

$main    = tg_service_cards( 'main' );
$consult = tg_service_cards( 'consultancy' );
$cols    = count( $main ) % 4 === 0 || count( $main ) > 4 ? 'g4' : 'g' . max( 1, count( $main ) );
?>
<section class="section<?php echo esc_attr( tg_first_class( $args ) ); ?>" id="services">
	<div class="wrap">
		<?php tg_sec_title( 'services_title', 'services_intro', 'services-title' ); ?>
		<?php if ( $main ) : ?>
		<div class="card-grid <?php echo esc_attr( $cols ); ?> reveal">
			<?php
			foreach ( $main as $c ) {
				tg_print_card( $c, false );
			}
			?>
		</div>
		<?php endif; ?>

		<?php if ( $consult ) : ?>
		<?php tg_sec_title( 'consult_title', 'consult_intro', 'consult-title', 'sec-title-sm' ); ?>
		<div class="card-grid g3 reveal">
			<?php
			foreach ( $consult as $c ) {
				tg_print_card( $c, true );
			}
			?>
		</div>
		<?php endif; ?>
	</div>
</section>
