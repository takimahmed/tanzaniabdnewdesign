<?php
/**
 * "Experience with" strip.
 *
 * @package tanzania-gateway
 */

defined( 'ABSPATH' ) || exit;
$names = array_map( 'tg_title', tg_items( 'tg_partner' ) );
if ( ! $names ) {
	$names = tg_default_partners();
}
?>
<section class="trust" aria-label="Experience">
	<div class="wrap">
		<?php if ( tg_mod( 'trust_label' ) ) : ?><p><?php echo esc_html( tg_mod( 'trust_label' ) ); ?></p><?php endif; ?>
		<ul>
			<?php foreach ( $names as $n ) : ?>
			<li><?php echo esc_html( $n ); ?></li>
			<?php endforeach; ?>
		</ul>
	</div>
</section>
